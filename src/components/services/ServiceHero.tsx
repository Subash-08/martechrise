import Link from 'next/link'
import { cn } from '@/lib/cn'

interface ServiceHeroProps {
  badge: string
  headline: string
  subheadline: string
  ctaLabel: string
  ctaHref: string
  statOne: { value: string; label: string }
  statTwo: { value: string; label: string }
  statThree: { value: string; label: string }
}

export function ServiceHero({
  badge,
  headline,
  subheadline,
  ctaLabel,
  ctaHref,
  statOne,
  statTwo,
  statThree,
}: ServiceHeroProps) {
  return (
    <section className="relative bg-gray-950 py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Badge, Headline, Subheadline, CTA */}
          <div className="flex flex-col justify-center">
            <div className="mb-6">
              <span className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm font-medium text-white">
                {badge}
              </span>
            </div>
            <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
              {headline}
            </h1>
            <p className="mb-8 text-lg leading-relaxed text-gray-300 md:text-xl">
              {subheadline}
            </p>
            <div>
              <Link
                href={ctaHref}
                className={cn(
                  'inline-flex items-center justify-center',
                  'rounded-lg bg-white px-8 py-4 text-base font-semibold text-gray-900',
                  'transition-all hover:bg-gray-100 hover:shadow-lg',
                  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
                )}
              >
                {ctaLabel}
              </Link>
            </div>
          </div>

          {/* Right: Stats */}
          <div className="flex flex-col justify-center space-y-8">
            <StatCard value={statOne.value} label={statOne.label} />
            <StatCard value={statTwo.value} label={statTwo.label} />
            <StatCard value={statThree.value} label={statThree.label} />
          </div>
        </div>
      </div>
    </section>
  )
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
      <div className="text-3xl font-bold text-white md:text-4xl">{value}</div>
      <div className="mt-2 text-sm leading-relaxed text-gray-300 md:text-base">
        {label}
      </div>
    </div>
  )
}
