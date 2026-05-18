import { Metadata } from 'next'
import { siteConfig } from '@/config/site'
import { generateSEO } from '@/lib/seo'
import { OrganizationStructuredData } from '@/components/seo/StructuredData'
import Link from 'next/link'
import { AboutSectionServer } from '@/components/sections/about/AboutSection.server'
import { AboutHeroClient } from '@/components/sections/about/AboutHero.client'
import { WhoWeAreClient } from '@/components/sections/about/WhoWeAre.client'
import { FoundationSectionClient } from '@/components/sections/about/FoundationSection.client'
import { OriginStoryClient } from '@/components/sections/about/OriginStory.client'
import CTASection from '@/components/sections/CTASection'
import { CertificationsClient } from '@/components/sections/about/Certifications.client'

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

      {/* Who We Are */}
      <WhoWeAreClient />

      {/* Foundation Section */}
      <FoundationSectionClient />

      {/* Origin Story */}
      <OriginStoryClient />

      {/* Stats Bar / About Section */}
      <AboutSectionServer />

      {/* Certifications & Partnerships */}
      <CertificationsClient />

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

      <CTASection />
    </>
  )
}
