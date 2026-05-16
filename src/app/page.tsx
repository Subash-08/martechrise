import { generateSEO } from '@/lib/seo';
import { OrganizationStructuredData } from '@/components/seo/StructuredData';
import HeroSection from '@/components/sections/hero/HeroSection';
import ClientLogos from '@/components/sections/ClientLogos';
import ServicesSection from '@/components/sections/services/ServicesSection';
import { ProductFeaturesServer } from '@/components/sections/ProductFeaturesServer';
import { IndustryInsightsServer } from '@/components/sections/IndustryInsightsServer';
import { TestimonialsSectionServer } from '@/components/sections/TestimonialsSectionServer';
import FeaturedCaseStudySection from '@/components/sections/FeaturedCaseStudySection';
import { IssuesSectionServer } from '@/components/sections/issues/IssuesSection.server';
import FAQSection from '@/components/sections/FAQSection';
import CTASection from '@/components/sections/CTASection';

export const revalidate = 3600;

export const metadata = generateSEO({
    title: 'Analytics Tracking & Implementation Experts',
    description: 'Fix broken tracking, build accurate data pipelines, and scale your marketing with confidence. MarTechRise delivers GA4, GTM, server-side tracking, and attribution solutions for B2B and e-commerce brands.',
    keywords: [
        'analytics tracking implementation',
        'GA4 setup',
        'GTM implementation',
        'server-side tracking',
        'marketing attribution',
        'data layer setup',
        'conversion tracking',
        'MarTech consulting',
    ],
});

export default async function HomePage() {
    return (
        <main>
            <OrganizationStructuredData />
            <HeroSection />
            <ClientLogos />
            <IssuesSectionServer />
            <ServicesSection />
            <ProductFeaturesServer />
            <IndustryInsightsServer />
            <FeaturedCaseStudySection />
            <TestimonialsSectionServer />
            <FAQSection />
            <CTASection />
        </main>
    );
}
