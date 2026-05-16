import { Metadata } from 'next'
import { siteConfig } from '@/config/site'
import { generateSEO } from '@/lib/seo'
import { OrganizationStructuredData } from '@/components/seo/StructuredData'
import Link from 'next/link'
import { AboutSectionServer } from '@/components/sections/about/AboutSection.server'
import { AboutHeroClient } from '@/components/sections/about/AboutHero.client'

// SEO Metadata
export const metadata: Metadata = generateSEO({
  title: 'About Us | Analytics Tracking Experts',
  description:
    'MarTechRise fixes broken tracking for enterprise marketing teams. Learn about our team, mission, and why leading brands trust us for GA4, Adobe Analytics, and server-side tracking.',
  keywords: [
    'analytics consulting agency',
    'marketing analytics team',
    'GA4 implementation experts',
  ],
  url: `${siteConfig.url}/about`,
});

export default function AboutPage() {
  return (
    <>
      <OrganizationStructuredData />

      {/* Hero Section */}
      <AboutHeroClient />

      {/* Origin Story */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Why We Exist</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              {/* ⚠️ PLACEHOLDER: Replace with your actual founding story */}
              MarTechRise was founded when our team repeatedly saw the same problem: enterprise marketing
              teams losing 30-50% of their conversion data to broken tracking, ad blockers, and iOS privacy
              restrictions. Traditional analytics agencies were still implementing client-side tracking in
              2024, while server-side tracking and Meta CAPI became essential for accurate attribution.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              {/* ⚠️ PLACEHOLDER: Add your specific origin details */}
              We built MarTechRise to be different — a technical-first agency where every consultant can
              actually implement, not just strategize. Our team has deep expertise in Google Tag Manager
              Server-Side, Meta Conversions API, GA4 Measurement Protocol, and building clean data pipelines
              that enterprise teams can trust.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Today, we work with B2B enterprises across e-commerce, fintech, healthcare, and SaaS — helping
              them eliminate data loss, fix attribution, and scale marketing with confidence.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Bar / About Section */}
      <AboutSectionServer />

      {/* Our Approach / How We're Different */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Why Leading Brands Choose MarTechRise
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-8 rounded-lg">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Technical-First Team</h3>
              <p className="text-gray-700">
                Every consultant on our team can actually implement server-side tracking, Meta CAPI, and
                complex GA4 setups — not just create strategy decks. We write code, debug tags, and build
                data pipelines.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-lg">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Server-Side Specialists</h3>
              <p className="text-gray-700">
                While most agencies still rely on client-side tracking, we specialize in server-side GTM and
                Meta CAPI — the only way to recover 20-30% of conversions lost to iOS restrictions and ad
                blockers.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-lg">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">US + India Coverage</h3>
              <p className="text-gray-700">
                Our dual presence in the US and India means 24/7 support for your team, faster delivery
                cycles, and enterprise-quality work at competitive pricing. Best of both worlds.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-lg">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">B2B-Only Focus</h3>
              <p className="text-gray-700">
                We exclusively serve B2B enterprises, so we understand long sales cycles, complex attribution,
                and multi-touch journeys. We don't dilute our expertise with consumer analytics projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Core Values</h2>
          <div className="space-y-8">
            {/* ⚠️ PLACEHOLDER: Replace with your actual company values */}
            <div className="border-l-4 border-blue-600 pl-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Technical Excellence</h3>
              <p className="text-gray-700">
                We don't stop at strategy — we implement, test, and validate every tracking setup to ensure
                98%+ data accuracy. Our team stays current with every platform update and privacy change.
              </p>
            </div>

            <div className="border-l-4 border-blue-600 pl-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Transparent Communication</h3>
              <p className="text-gray-700">
                No jargon, no black boxes. We explain what we're doing, why it matters, and how it impacts
                your business in plain English. You'll always know the status of your project.
              </p>
            </div>

            <div className="border-l-4 border-blue-600 pl-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Outcome-Driven</h3>
              <p className="text-gray-700">
                We measure success by your business outcomes — accurate attribution, recovered conversions,
                and confident decision-making — not by the number of tags we deploy.
              </p>
            </div>

            <div className="border-l-4 border-blue-600 pl-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Long-Term Partnerships</h3>
              <p className="text-gray-700">
                We build relationships, not one-off projects. Many of our clients have been with us for years
                as their trusted analytics partner through platform migrations and organizational growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Partnerships */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Certified Platform Partners
          </h2>
          {/* ⚠️ PLACEHOLDER: Add your actual certifications */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-60">
            <div className="text-center">
              <div className="text-sm font-semibold text-gray-700">Google Cloud Partner</div>
              <div className="text-xs text-gray-500">⚠️ Add certification badge</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-semibold text-gray-700">Adobe Solution Partner</div>
              <div className="text-xs text-gray-500">⚠️ Add certification badge</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-semibold text-gray-700">Meta Business Partner</div>
              <div className="text-xs text-gray-500">⚠️ Add certification badge</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-semibold text-gray-700">Tealium Partner</div>
              <div className="text-xs text-gray-500">⚠️ Add certification badge</div>
            </div>
          </div>
          <p className="text-center text-gray-600 mt-8">
            {/* ⚠️ Update with your actual partnership details */}
            MarTechRise holds official partnerships and certifications across all major analytics platforms.
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">Meet the Team</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            {/* ⚠️ PLACEHOLDER: Update team size and description */}
            Our team of analytics engineers, data architects, and implementation specialists brings decades of
            combined experience from enterprise brands and leading agencies.
          </p>

          {/* ⚠️ PLACEHOLDER: Add your actual team members */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-gray-500 text-xs">⚠️ Add photo</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-1">Founder Name</h3>
              <p className="text-blue-600 mb-2">Founder & CEO</p>
              <p className="text-gray-600 text-sm mb-3">
                Former analytics lead at [Company]. 10+ years in marketing analytics and tracking
                implementation.
              </p>
              <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                LinkedIn →
              </a>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-gray-500 text-xs">⚠️ Add photo</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-1">Team Member Name</h3>
              <p className="text-blue-600 mb-2">Head of Implementation</p>
              <p className="text-gray-600 text-sm mb-3">
                Certified Google Analytics and Adobe Analytics expert with 8+ years implementing enterprise
                tracking.
              </p>
              <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                LinkedIn →
              </a>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-gray-500 text-xs">⚠️ Add photo</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-1">Team Member Name</h3>
              <p className="text-blue-600 mb-2">Server-Side Architect</p>
              <p className="text-gray-600 text-sm mb-3">
                Specializes in sGTM and Meta CAPI implementations. Built server-side infrastructure for 30+
                enterprise clients.
              </p>
              <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                LinkedIn →
              </a>
            </div>
          </div>

          <p className="text-center text-gray-600 mt-8">
            {/* ⚠️ Update with your hiring status */}
            We're growing! Check our <Link href="/careers" className="text-blue-600 hover:underline">careers page</Link> for open positions.
          </p>
        </div>
      </section>

      {/* Location & Operations */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Global Presence, Local Expertise</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-8 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">🇮🇳 India (HQ)</h3>
              <p className="text-gray-700 mb-2">
                {/* ⚠️ Update with specific address if desired */}
                Chennai, Tamil Nadu
              </p>
              <p className="text-gray-600">
                Our primary development and implementation hub. Home to our core engineering team.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">🇺🇸 United States</h3>
              <p className="text-gray-700 mb-2">
                {/* ⚠️ Update with US presence details */}
                Remote-first for US clients
              </p>
              <p className="text-gray-600">
                Dedicated account management and consulting for North American enterprise clients.
              </p>
            </div>
          </div>

          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h4 className="font-semibold text-gray-900 mb-2">Working Across Time Zones</h4>
            <p className="text-gray-700">
              Our India + US setup means we can provide support during both IST and EST/PST business hours.
              Most client questions get answered within 2-4 hours, regardless of your time zone.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-600 to-blue-700">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Fix Your Tracking?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Book a free analytics audit and we'll show you exactly where your tracking is breaking and how
            to fix it.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/analytics-audit"
              className="inline-block bg-white hover:bg-gray-100 text-blue-600 font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              Book Free Audit
            </Link>
            <Link
              href="/contact"
              className="inline-block bg-blue-800 hover:bg-blue-900 text-white font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
