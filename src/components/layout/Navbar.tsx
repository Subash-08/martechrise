'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import { navServices, navResources } from '@/data/services'
import { siteConfig } from '@/config/site'
import {
  navbarReveal,
  dropdownPanel,
  staggerContainer,
  staggerItem,
  mobileMenu,
  mobileMenuItem,
  transitions,
} from '@/lib/motion'

/* ── Types ── */
type DropdownKey = 'services' | 'resources'

interface NavLink {
  name: string
  href?: string
  dropdown?: DropdownKey
}

/* ── Nav structure — aligned with siteConfig Phase 1 ── */
const NAV_LINKS: NavLink[] = [
  { name: 'About', href: '/about' },
  { name: 'Industries', href: '/industries' },
  { name: 'Services', dropdown: 'services' },
  { name: 'Case Studies', href: '/case-studies' },
  { name: 'Blog', href: '/blog' },
]

/* ============================================================
   Navbar — MarTechRise enterprise navigation
   Converted from React Router → Next.js App Router.

   Changes from original React code:
   - react-router-dom Link/useNavigate → next/link + usePathname
   - Fixed undefined `resources` variable
   - Fixed "Blog" dropdown key (was invalid — now "Resources" dropdown)
   - Added mobile drawer with services accordion
   - Added useReducedMotion for accessibility
   - Added admin route guard (returns null)
   ============================================================ */
export default function Navbar() {
  const pathname = usePathname()
  const shouldReduce = useReducedMotion()

  const [open, setOpen] = useState<DropdownKey | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileServices, setMobileServices] = useState(false)

  /* Guard: no navbar on admin routes */
  if (pathname?.startsWith('/admin')) return null

  const closeAll = () => {
    setOpen(null)
    setMobileOpen(false)
    setMobileServices(false)
  }

  return (
    <>
      <motion.header
        variants={shouldReduce ? undefined : navbarReveal}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-[1000] px-4 sm:px-6 lg:px-10 py-4 sm:py-5"
        onMouseLeave={() => setOpen(null)}
      >
        <div className="mx-auto max-w-7xl">

          {/* ── Pill ── */}
          <div className="flex items-center justify-between rounded-full bg-white  border border-border/60 px-5 shadow-card-soft">

            {/* Logo */}
            <Link
              href="/"
              className="flex items-center shrink-0"
              onClick={closeAll}
            >
              <Image
                src="/assets/images/logo.jpeg"
                alt={siteConfig.name}
                width={200}
                height={50}
                priority
                className="w-[150px] md:w-[180px] h-auto object-contain"
              />
            </Link>

            {/* ── Desktop Nav ── */}
            <nav
              className="hidden md:flex items-center gap-0.5"
              aria-label="Main navigation"
            >
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={shouldReduce ? undefined : { opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.28 + i * 0.065, ...transitions.base }}
                  onMouseEnter={() => link.dropdown && setOpen(link.dropdown)}
                >
                  {link.dropdown ? (
                    <button
                      className="flex items-center gap-1 px-4 py-2 text-sm text-foreground/75 hover:text-foreground rounded-full hover:bg-secondary transition-colors"
                      aria-expanded={open === link.dropdown}
                      aria-haspopup="true"
                    >
                      {link.name}
                      <motion.span
                        animate={shouldReduce ? undefined : { rotate: open === link.dropdown ? 180 : 0 }}
                        transition={transitions.fast}
                        aria-hidden
                      >
                        <ChevronDown className="w-3.5 h-3.5" />
                      </motion.span>
                    </button>
                  ) : (
                    <Link
                      href={link.href!}
                      onClick={() => setOpen(null)}
                      className="px-4 py-2 text-sm text-foreground/75 hover:text-foreground rounded-full hover:bg-secondary transition-colors inline-block"
                    >
                      {link.name}
                    </Link>
                  )}
                </motion.div>
              ))}
            </nav>

            {/* ── CTA + mobile toggle ── */}
            <div className="flex items-center gap-2">
              <motion.div
                initial={shouldReduce ? undefined : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, ...transitions.base }}
                className="hidden md:block"
              >
                <Link
                  href={siteConfig.nav.cta.href}
                  onClick={closeAll}
                  className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-full bg-foreground text-background hover:bg-foreground/88 transition-all hover:scale-[1.03]"
                >
                  {siteConfig.nav.cta.label}
                </Link>
              </motion.div>

              <button
                className="md:hidden p-2 text-foreground rounded-full hover:bg-secondary transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* ── Desktop Dropdown Panel ── */}
          <AnimatePresence>
            {open && (
              <motion.div
                key={open}
                variants={shouldReduce ? undefined : dropdownPanel}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={transitions.fast}
                onMouseEnter={() => setOpen(open)}
                role="menu"
                className="absolute top-full left-50 -translate-x-1/2 mt-3 w-[min(95vw,960px)] rounded-3xl bg-background/92 backdrop-blur-[70px] border border-border/60 shadow-card-soft p-5"
              >
                {open === 'services' ? (
                  <motion.div
                    variants={shouldReduce ? undefined : staggerContainer(0.045)}
                    initial="hidden"
                    animate="visible"
                    className="grid sm:grid-cols-2 gap-1.5"
                  >
                    {navServices.map((s) => (
                      <motion.div
                        key={s.slug}
                        variants={shouldReduce ? undefined : staggerItem}
                        transition={transitions.base}
                      >
                        <Link
                          href={`/services/${s.slug}`}
                          onClick={closeAll}
                          role="menuitem"
                          className="group flex items-start gap-4 p-4 rounded-2xl hover:bg-secondary transition-colors"
                        >
                          <div className="w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br from-[hsl(var(--brand-orange)/0.15)] to-[hsl(var(--brand-pink)/0.15)] flex items-center justify-center text-foreground group-hover:scale-110 transition-transform">
                            <s.icon className="w-5 h-5" aria-hidden />
                          </div>
                          <div className="min-w-0">
                            <div className="font-display font-semibold text-foreground text-sm leading-snug">
                              {s.name}
                            </div>
                            <div className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                              {s.short}
                            </div>
                          </div>
                        </Link>
                      </motion.div>
                    ))}

                    {/* View all */}
                    <div className="sm:col-span-2 pt-1.5 border-t border-border/50 mt-0.5">
                      <Link
                        href="/services"
                        onClick={closeAll}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        View all services →
                      </Link>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    variants={shouldReduce ? undefined : staggerContainer(0.06)}
                    initial="hidden"
                    animate="visible"
                    className="grid sm:grid-cols-3 gap-1.5"
                  >
                    {navResources.map((r) => (
                      <motion.div
                        key={r.name}
                        variants={shouldReduce ? undefined : staggerItem}
                        transition={transitions.base}
                      >
                        <Link
                          href={r.href}
                          onClick={closeAll}
                          role="menuitem"
                          className="block p-4 rounded-2xl hover:bg-secondary transition-colors"
                        >
                          <div className="font-display font-semibold text-foreground text-sm">
                            {r.name}
                          </div>
                          <div className="text-xs text-muted-foreground mt-0.5">
                            {r.desc}
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            variants={shouldReduce ? undefined : mobileMenu}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[999] bg-background flex flex-col md:hidden overflow-y-auto"
            aria-label="Mobile navigation"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border/60">
              <Link href="/" className="flex items-center shrink-0" onClick={closeAll}>
                <Image
                  src="/assets/images/logo.jpeg"
                  alt={siteConfig.name}
                  width={200}
                  height={50}
                  priority
                  className="w-[150px] h-auto object-contain"
                />
              </Link>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-2 text-foreground rounded-full hover:bg-secondary transition-colors"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Links */}
            <nav className="flex flex-col px-4 py-4 gap-0.5 flex-1">
              <motion.div
                variants={shouldReduce ? undefined : staggerContainer(0.055, 0.08)}
                initial="hidden"
                animate="visible"
              >
                {/* Services accordion */}
                <motion.div variants={shouldReduce ? undefined : mobileMenuItem} transition={transitions.base}>
                  <button
                    className="flex items-center justify-between w-full px-4 py-3.5 text-base font-medium text-foreground/80 hover:text-foreground rounded-xl hover:bg-secondary transition-colors"
                    onClick={() => setMobileServices(!mobileServices)}
                    aria-expanded={mobileServices}
                  >
                    Services
                    <motion.span
                      animate={shouldReduce ? undefined : { rotate: mobileServices ? 180 : 0 }}
                      transition={transitions.fast}
                      aria-hidden
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence>
                    {mobileServices && (
                      <motion.div
                        initial={shouldReduce ? undefined : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={transitions.base}
                        className="overflow-hidden pl-4"
                      >
                        <div className="flex flex-col gap-0.5 py-1">
                          {navServices.map((s) => (
                            <Link
                              key={s.slug}
                              href={`/services/${s.slug}`}
                              onClick={closeAll}
                              className="flex items-center gap-3 px-4 py-3 text-sm text-foreground/75 hover:text-foreground rounded-xl hover:bg-secondary transition-colors"
                            >
                              <s.icon className="w-4 h-4 shrink-0 text-muted-foreground" aria-hidden />
                              {s.name}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Regular links + Resources */}
                {NAV_LINKS.filter((l) => !l.dropdown).map((link) => (
                  <motion.div
                    key={link.name}
                    variants={shouldReduce ? undefined : mobileMenuItem}
                    transition={transitions.base}
                  >
                    <Link
                      href={link.href!}
                      onClick={closeAll}
                      className="block px-4 py-3.5 text-base font-medium text-foreground/80 hover:text-foreground rounded-xl hover:bg-secondary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}

                <motion.div variants={shouldReduce ? undefined : mobileMenuItem} transition={transitions.base}>
                  {navResources.map((r) => (
                    <Link
                      key={r.name}
                      href={r.href}
                      onClick={closeAll}
                      className="block px-4 py-3.5 text-base font-medium text-foreground/80 hover:text-foreground rounded-xl hover:bg-secondary transition-colors"
                    >
                      {r.name}
                    </Link>
                  ))}
                </motion.div>
              </motion.div>
            </nav>

            {/* CTA */}
            <div className="px-6 pb-8 pt-4 border-t border-border/60">
              <Link
                href={siteConfig.nav.cta.href}
                onClick={closeAll}
                className="flex items-center justify-center w-full px-6 py-4 text-base font-semibold rounded-full bg-foreground text-background hover:bg-foreground/88 transition-colors"
              >
                {siteConfig.nav.cta.label}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
