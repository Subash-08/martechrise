import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { AnimatedText, FadeIn } from '@/components/anim/AnimatedText'
import { FooterNewsletter, FooterSocials } from './FooterInteractive'
import { siteConfig } from '@/config/site'

const groups = [
  {
    title: "Company", links: [
      { label: "Home", to: "/" },
      { label: "About", to: "/about" },
      { label: "Services", to: "/services" },
      { label: "Case Studies", to: "/case-studies" },
      { label: "Contact", to: "/contact" },
    ]
  },
  {
    title: "Services", links: [
      { label: "Tracking Architecture", to: "/services/tracking-architecture" },
      { label: "Analytics", to: "/services/analytics-implementation" },
      { label: "Event Tracking", to: "/services/conversion-event-tracking" },
      { label: "Server-Side Tracking", to: "/services/server-side-tracking" },
      { label: "QA & Data Validation", to: "/services/qa-data-validation" },
      { label: "Analytics Reporting", to: "/services/analytics-reporting-attribution" },
    ]
  },
  {
    title: "Resources", links: [
      { label: "Blog", to: "/blog" },
      { label: "Guides", to: "/guides" },
      { label: "Checklists", to: "/checklists" },
      { label: "Privacy", to: "/privacy-policy" },
      { label: "Terms", to: "/terms" },
    ]
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-foreground text-background overflow-hidden" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Footer</h2>

      <div className="px-6 lg:px-12 pt-20 pb-10">
        {/* Top: newsletter + nav */}
        <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-14">
          <FadeIn>
            <div>
              <h3 className="font-display font-semibold text-3xl md:text-4xl mb-6">
                Stay updated with MarTechRise
              </h3>
              <FooterNewsletter />
              <FooterSocials />
            </div>
          </FadeIn>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            {groups.map((g, gi) => (
              <FadeIn key={g.title} delay={gi * 0.1}>
                <h4 className="text-background/60 text-sm mb-4 font-semibold">{g.title}</h4>
                <ul className="space-y-3">
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.to}
                        className="group inline-flex items-center gap-1 text-background hover:text-background/70 transition-colors"
                      >
                        {l.label}
                        <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Giant brand wordmark */}
        <div className="mx-auto max-w-7xl mt-20 mb-8 overflow-hidden">
          <AnimatedText
            text="MARTECHRISE"
            as="span"
            mode="letter"
            stagger={0.04}
            className="font-display font-black text-[10vw] leading-[0.9] tracking-tighter text-background block text-center"
          />
        </div>

        {/* Bottom copyright */}
        <div className="mx-auto max-w-7xl pt-6 border-t border-background/15 flex flex-col md:flex-row justify-between gap-4 text-xs text-background/60">
          <span>Copyright © {new Date().getFullYear()} {siteConfig.name} | Empowering Businesses with Reliable Data.</span>
          <nav className="flex gap-6" aria-label="Footer Legal Navigation">
            <Link href="/privacy-policy" className="hover:text-background transition-colors">Privacy Policy</Link>
            <span className="text-background/30" aria-hidden="true">|</span>
            <Link href="/terms" className="hover:text-background transition-colors">Terms & Conditions</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
