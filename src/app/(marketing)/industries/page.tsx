import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { siteConfig } from '@/config/site';
import { OrganizationStructuredData } from '@/components/seo/StructuredData';
import { industriesFaq, allIndustriesData } from '@/data/industries';

import IndustriesHero from '@/components/industries/IndustriesHero';
import IndustriesStats from '@/components/industries/IndustriesStats';
import IndustriesOverview from '@/components/industries/IndustriesOverview';
import IndustryBlock from '@/components/industries/IndustryBlock';
import IndustriesFaq from '@/components/industries/IndustriesFaq.client';
import IndustriesCTA from '@/components/industries/IndustriesCTA';
import CTASection from '@/components/sections/CTASection';

export const metadata: Metadata = generateSEO({
  title: 'Industries We Serve - E-commerce, Finance, Healthcare Analytics | MarTechRise',
  description: 'Specialized analytics implementation for E-commerce, Finance, Healthcare, Travel, Insurance, Life Sciences, and D2C. Secure, server-side data infrastructure.',
  keywords: [
    'ecommerce analytics implementation',
    'fintech analytics',
    'healthcare analytics tracking',
    'travel booking analytics',
    'insurance funnel tracking',
    'life sciences analytics',
    'd2c attribution',
    'server-side tracking',
    'pci-dss analytics',
    'hipaa analytics tracking'
  ],
  url: `${siteConfig.url}/industries`,
});

export default function IndustriesPage() {
  return (
    <main itemScope itemType="https://schema.org/WebPage">
      <OrganizationStructuredData />

      {/* FAQPage Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: industriesFaq.map((faq) => ({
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
              { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
              { '@type': 'ListItem', position: 2, name: 'Industries', item: `${siteConfig.url}/industries` },
            ],
          }),
        }}
      />

      <div className="bg-white overflow-hidden">
        <IndustriesHero />
        <IndustriesStats />
        <IndustriesOverview />

        {/* Dynamically render all 7 industries using the exact same structural pattern */}
        {allIndustriesData.map((industry, index) => (
          <IndustryBlock key={industry.id} data={industry} index={index} />
        ))}

        <IndustriesFaq />
        <CTASection />
      </div>
    </main>
  );
}
