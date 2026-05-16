import { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { OrganizationStructuredData } from '@/components/seo/StructuredData';
import {
  Shield,
  Lock,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Users,
  BarChart3,
  Zap,
  FileCheck,
  Database,
  Globe,
  ShoppingCart,
  CreditCard,
  BarChart2
} from 'lucide-react';
import { siteConfig } from '@/config/site';

// SEO Metadata
export const metadata: Metadata = generateSEO({
  title: 'Industries We Serve - E-commerce & Fintech Analytics | MarTechRise',
  description:
    'Specialized analytics implementation for E-commerce and Fintech. We fix broken tracking, recover lost revenue data, and ensure PCI-DSS compliant server-side tracking.',
  keywords: [
    'ecommerce analytics implementation',
    'fintech analytics',
    'shopify ga4 tracking',
    'banking ga4 tracking',
    'server-side tracking',
    'pci-dss analytics',
  ],
  url: `${siteConfig.url}/industries`,
});

export default function IndustriesPage() {
  return (
    <>
      <OrganizationStructuredData />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-950 via-gray-900 to-slate-950 text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Specialized Analytics for <span className="text-blue-500">Complex Industries</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed">
              We build highly accurate, compliant, and robust tracking infrastructure specifically tailored for the unique challenges of E-commerce and Financial Services.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                href="#ecommerce"
                className="flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 px-8 py-4 rounded-xl transition-all"
              >
                <div className="bg-blue-500/20 p-2 rounded-lg">
                  <ShoppingCart className="w-6 h-6 text-blue-400" />
                </div>
                <div className="text-left">
                  <div className="text-sm text-gray-400 font-medium">Jump to</div>
                  <div className="text-lg font-semibold text-white">E-commerce</div>
                </div>
              </Link>
              
              <Link
                href="#fintech"
                className="flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 px-8 py-4 rounded-xl transition-all"
              >
                <div className="bg-blue-500/20 p-2 rounded-lg">
                  <Shield className="w-6 h-6 text-blue-400" />
                </div>
                <div className="text-left">
                  <div className="text-sm text-gray-400 font-medium">Jump to</div>
                  <div className="text-lg font-semibold text-white">Fintech & Banking</div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          E-COMMERCE SECTION
      ========================================= */}
      <section id="ecommerce" className="pt-24 pb-16 bg-white border-b border-gray-100 scroll-mt-20">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* E-commerce Header */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <ShoppingCart className="w-4 h-4" />
                E-commerce Analytics
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Stop Losing 30% of Your E-commerce Revenue Data
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Fix broken tracking, implement server-side infrastructure, and recover lost conversions from iOS users, ad blockers, and payment processor redirects.
              </p>
              <Link
                href="/analytics-audit"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                Book Free E-commerce Audit
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8">
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-6">Typical Issues We Fix</div>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3">
                  <div className="bg-red-100 p-1 rounded-full mt-0.5"><AlertTriangle className="w-4 h-4 text-red-600" /></div>
                  <span>Revenue mismatch between GA4 and Shopify/WooCommerce</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-red-100 p-1 rounded-full mt-0.5"><AlertTriangle className="w-4 h-4 text-red-600" /></div>
                  <span>iOS users not tracked due to ATT restrictions</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-red-100 p-1 rounded-full mt-0.5"><AlertTriangle className="w-4 h-4 text-red-600" /></div>
                  <span>Payment processor redirects breaking attribution</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-red-100 p-1 rounded-full mt-0.5"><AlertTriangle className="w-4 h-4 text-red-600" /></div>
                  <span>40%+ of events blocked by ad blockers</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-red-100 p-1 rounded-full mt-0.5"><AlertTriangle className="w-4 h-4 text-red-600" /></div>
                  <span>Meta ads showing half the actual conversions</span>
                </li>
              </ul>
            </div>
          </div>

          {/* E-commerce Challenges Grid */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">E-commerce Tracking Challenges We Solve</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'Revenue Mismatches', desc: 'Missing purchase events from users closing browser early or payment redirects.', fix: 'Fixed with server-side purchase tracking via webhooks' },
                { title: 'iOS Attribution Loss', desc: 'Safari ITP and ATT destroying attribution for longer sales cycles.', fix: 'Recovered with server-side GTM + Meta CAPI' },
                { title: 'Ad Blocker Impact', desc: 'Making marketing decisions on incomplete data missing 40-60% of traffic.', fix: 'Bypassed with first-party server-side tracking' },
                { title: 'Cross-Device Journeys', desc: 'Users spanning mobile, desktop, and tablet showing as separate users.', fix: 'Unified with GA4 User ID + Google Signals' },
                { title: 'Product Blind Spots', desc: 'Empty items arrays preventing product-level ROAS and reporting.', fix: 'Fixed with proper GA4 ecommerce schema' },
                { title: 'Payment Redirects', desc: 'Conversions showing as direct traffic after returning from Stripe/PayPal.', fix: 'Maintained with GA4 linker parameters' }
              ].map((item, i) => (
                <div key={i} className="bg-gray-50 border border-gray-100 p-6 rounded-xl hover:shadow-md transition-shadow">
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h4>
                  <p className="text-gray-600 mb-4 text-sm">{item.desc}</p>
                  <p className="text-sm text-blue-600 font-semibold bg-blue-50 inline-block px-3 py-1 rounded-md">→ {item.fix}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* E-commerce Platforms */}
          <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white">
            <div className="text-center mb-10">
              <h3 className="text-2xl font-bold mb-4">E-commerce Platforms We Support</h3>
              <p className="text-slate-400">Deep expertise implementing analytics across all major platforms</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-xl">
                <div className="font-bold text-lg mb-1">Shopify</div>
                <div className="text-xs text-slate-400">Plus / Extensibility</div>
              </div>
              <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-xl">
                <div className="font-bold text-lg mb-1">WooCommerce</div>
                <div className="text-xs text-slate-400">Custom / Subscriptions</div>
              </div>
              <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-xl">
                <div className="font-bold text-lg mb-1">Magento</div>
                <div className="text-xs text-slate-400">Adobe Commerce</div>
              </div>
              <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-xl">
                <div className="font-bold text-lg mb-1">Headless</div>
                <div className="text-xs text-slate-400">Next.js / Custom</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          FINTECH SECTION
      ========================================= */}
      <section id="fintech" className="pt-24 pb-20 bg-slate-50 scroll-mt-20">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Fintech Header */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-1 gap-4">
                {[
                  { title: 'PII Leaking to Ad Platforms', icon: Lock, problem: 'Google/Meta pixels capture email, phone in URLs' },
                  { title: 'PCI-DSS Non-Compliance', icon: Shield, problem: 'Payment tracking storing card data in browser' },
                  { title: 'Fraud Detection Blind Spots', icon: AlertTriangle, problem: 'Can\'t track behavior without violating GDPR' },
                  { title: 'Broken Loan Funnel Attribution', icon: BarChart3, problem: 'Multi-step applications span 3-7 days and break' }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition-shadow flex gap-4 items-center">
                    <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
                      <item.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{item.title}</h4>
                      <p className="text-sm text-slate-600">{item.problem}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <Shield className="w-4 h-4" />
                PCI-DSS Compliant Analytics
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                Track Financial Conversions Without Compromising Security
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Server-side analytics for fintech, banking, and BFSI. Measure KPIs while maintaining PCI-DSS compliance and protecting sensitive financial data.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                Book Free Security Audit
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Fintech Approach */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">Secure Implementation Process</h3>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { step: '01', title: 'Security Audit', desc: 'Identify PII leakage, non-compliant cookies, and unencrypted data.' },
                { step: '02', title: 'Server Architecture', desc: 'Build secure tracking layer where all data flows through your backend.' },
                { step: '03', title: 'PII Scrubbing', desc: 'Replace sensitive identifiers with secure hashed tokens.' },
                { step: '04', title: 'Identity Resolution', desc: 'Connect mobile & web sessions securely across 30+ day journeys.' }
              ].map((item, idx) => (
                <div key={idx} className="bg-white border border-slate-200 p-6 rounded-xl relative overflow-hidden">
                  <div className="absolute -right-4 -top-4 text-7xl font-bold text-slate-50 opacity-50 z-0">{item.step}</div>
                  <div className="relative z-10">
                    <h4 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h4>
                    <p className="text-sm text-slate-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Fintech Platforms */}
          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">Financial Technology Stack</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { cat: 'Digital Banking', icon: Database, items: 'Temenos, Mambu, nCino, Backbase' },
                { cat: 'Payment Processors', icon: Zap, items: 'Stripe, Adyen, Braintree, Razorpay' },
                { cat: 'Lending & Credit', icon: TrendingUp, items: 'LendingClub, Blend, Roostify' },
                { cat: 'Wealth & Trading', icon: BarChart2, items: 'Wealthfront, Betterment, Plaid' },
                { cat: 'Mobile Banking', icon: Globe, items: 'React Native, Flutter, Swift, Kotlin' },
                { cat: 'Insurance Tech', icon: Shield, items: 'Lemonade, Duck Creek, Guidewire' }
              ].map((item, idx) => (
                <div key={idx} className="bg-white border border-slate-200 p-5 rounded-xl flex gap-4 items-center">
                  <div className="bg-indigo-50 p-3 rounded-lg flex-shrink-0">
                    <item.icon className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{item.cat}</h4>
                    <p className="text-xs text-slate-500 mt-1">{item.items}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          GLOBAL CTA
      ========================================= */}
      <section className="py-20 bg-blue-600 text-white text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Upgrade Your Analytics?</h2>
          <p className="text-xl text-blue-100 mb-10">
            Whether you need to recover lost e-commerce revenue data or secure your fintech tracking infrastructure, our experts are ready to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/analytics-audit"
              className="bg-white text-blue-600 hover:bg-gray-100 font-bold px-8 py-4 rounded-xl transition-colors"
            >
              Get a Free Technical Audit
            </Link>
            <Link
              href="/contact"
              className="bg-blue-800 text-white hover:bg-blue-900 font-bold px-8 py-4 rounded-xl transition-colors"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
