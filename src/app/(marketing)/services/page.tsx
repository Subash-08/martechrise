import { generateSEO } from '@/lib/seo'
import { servicesData, servicesConfig } from '@/lib/services-data'
import { siteConfig } from '@/config/site'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/cn'
import CTASection from '@/components/sections/CTASection'

export const metadata = generateSEO({
  title: servicesConfig.hubPage.meta.title,
  description: servicesConfig.hubPage.meta.description,
  url: `${siteConfig.url}/services`,
})

export default function ServicesPage() {
  const services = Object.values(servicesData)

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-gray-950 py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
              {servicesConfig.hubPage.headline}
            </h1>
            <p className="text-lg leading-relaxed text-gray-300 md:text-xl">
              {servicesConfig.hubPage.subheadline}
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group rounded-lg border border-gray-200 bg-white p-8 shadow-sm transition-all hover:border-gray-300 hover:shadow-lg"
              >
                <div className="mb-4">
                  <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-900">
                    {service.badge}
                  </span>
                </div>
                <h2 className="mb-4 text-2xl font-bold text-gray-900 group-hover:text-gray-700">
                  {service.meta.title}
                </h2>
                <p className="mb-6 leading-relaxed text-gray-600">
                  {service.meta.description}
                </p>
                <div className="flex items-center text-sm font-semibold text-gray-900 group-hover:text-gray-700">
                  <span>Learn more</span>
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />

      {/* Organization Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: siteConfig.organization.name,
            legalName: siteConfig.organization.legalName,
            url: siteConfig.url,
            logo: `${siteConfig.url}${siteConfig.organization.logo}`,
            description: siteConfig.organization.description,
            address: {
              '@type': 'PostalAddress',
              addressLocality: siteConfig.organization.address.addressLocality,
              addressRegion: siteConfig.organization.address.addressRegion,
              addressCountry: siteConfig.organization.address.addressCountry,
            },
            sameAs: siteConfig.organization.sameAs,
          }),
        }}
      />

      {/* ItemList Schema for Services */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            itemListElement: services.map((service, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              item: {
                '@type': 'Service',
                name: service.meta.title,
                description: service.meta.description,
                url: `${siteConfig.url}/services/${service.slug}`,
                provider: {
                  '@type': 'Organization',
                  name: siteConfig.organization.name,
                },
              },
            })),
          }),
        }}
      />

      {/* Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: siteConfig.url,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Services',
                item: `${siteConfig.url}/services`,
              },
            ],
          }),
        }}
      />
    </main>
  )
}
