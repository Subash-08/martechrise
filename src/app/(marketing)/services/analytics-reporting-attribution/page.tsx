import { generateSEO } from '@/lib/seo'
import { servicesData } from '@/lib/services-data'
import { siteConfig } from '@/config/site'
import { ServiceHero } from '@/components/services/ServiceHero'
import { ServiceProblemBlock } from '@/components/services/ServiceProblemBlock'
import { ServiceWhatIs } from '@/components/services/ServiceWhatIs'
import { ServiceProcess } from '@/components/services/ServiceProcess'
import { ServiceDeliverables } from '@/components/services/ServiceDeliverables'
import { ServicePlatforms } from '@/components/services/ServicePlatforms'
import { ServiceFaq } from '@/components/services/ServiceFaq'
import { ServiceCTA } from '@/components/services/ServiceCTA'

const service = servicesData['analytics-reporting-attribution']

export const metadata = generateSEO({
  title: service.meta.title,
  description: service.meta.description,
  url: `${siteConfig.url}/services/analytics-reporting-attribution`,
})

export default function AnalyticsReportingAttributionPage() {
  return (
    <main>
      <ServiceHero {...service.hero} badge={service.badge} />
      <ServiceProblemBlock {...service.problem} />
      <ServiceWhatIs {...service.whatIs} />
      <ServiceProcess {...service.process} />
      <ServiceDeliverables {...service.deliverables} />
      <ServicePlatforms {...service.platforms} />
      <ServiceFaq {...service.faq} />
      <ServiceCTA {...service.cta} />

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

      {/* Service Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.meta.title,
            description: service.meta.description,
            provider: {
              '@type': 'Organization',
              name: siteConfig.organization.name,
              url: siteConfig.url,
            },
            areaServed: [
              { '@type': 'Country', name: 'United States' },
              { '@type': 'Country', name: 'India' },
            ],
            serviceType: 'Analytics Reporting & Attribution',
          }),
        }}
      />

      {/* FAQPage Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: service.faq.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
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
              {
                '@type': 'ListItem',
                position: 3,
                name: service.meta.title,
                item: `${siteConfig.url}/services/analytics-reporting-attribution`,
              },
            ],
          }),
        }}
      />
    </main>
  )
}
