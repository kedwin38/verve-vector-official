import { Metadata } from "next";
import { MainLayout } from "@/components/layout";
import { Button } from "@/components/ui";
import { ArrowRight, CreditCard, Shield, Database, BarChart3, Building2, Zap } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Financial & Fintech Technology",
  description: "Secure, compliant financial systems and payment solutions for modern finance — banking, payments, lending, and regulatory technology.",
};

const capabilities = [
  { icon: CreditCard, title: "Payment Processing Systems", desc: "Multi-channel payment gateways, acquiring, issuing, tokenisation, and real-time settlement." },
  { icon: Shield, title: "Core Banking & Ledger Systems", desc: "Account management, transaction processing, general ledger, and regulatory reporting." },
  { icon: Database, title: "Lending & Credit Platforms", desc: "Origination, underwriting, servicing, collections, and portfolio management." },
  { icon: BarChart3, title: "Risk & Compliance", desc: "AML/KYC, fraud detection, regulatory reporting, stress testing, and audit trails." },
  { icon: Building2, title: "Wealth & Investment Management", desc: "Portfolio management, advisory platforms, robo-advice, and client reporting." },
  { icon: Zap, title: "Open Banking & APIs", desc: "PSD2 compliance, consent management, data sharing, and third-party integrations." },
];

export default function FinancialTechnologyPage() {
  return (
    <MainLayout>
      <section className="bg-navy text-white pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/20 text-orange text-sm font-medium mb-6">Industry</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Financial & Fintech Technology</h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">Secure, compliant financial systems and payment solutions for modern finance.</p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6">The Business Problem</h2>
          <div className="prose text-text-secondary space-y-4">
            <p>Financial institutions operate under intense regulatory scrutiny with legacy systems that are inflexible, expensive to maintain, and difficult to secure.</p>
            <p>Fintechs need to move fast but face compliance barriers. Traditional banks need to modernise without disrupting critical operations. Both need systems that are secure, auditable, and scalable.</p>
            <p>Data silos, batch processing, and manual reconciliation create operational risk and customer friction.</p>
          </div>
        </div>
      </section>

      <section className="section bg-light-bg">
        <div className="container max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6">Our Solution</h2>
          <div className="prose text-text-secondary space-y-4 mb-8">
            <p>We build financial technology that balances innovation with compliance. Event-driven architectures for real-time processing. Immutable ledgers for auditability. API-first design for ecosystem participation.</p>
            <p>Whether you&apos;re a bank modernising core systems, a fintech scaling payment infrastructure, or a regulator building oversight tools — we understand the constraints and the possibilities.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
            {capabilities.map((capability) => (
              <div key={capability.title} className="p-6 rounded-card border border-border bg-white hover:border-orange/50 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-orange-light flex items-center justify-center text-orange mb-4">
                  <capability.icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-charcoal mb-2">{capability.title}</h3>
                <p className="text-text-secondary">{capability.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-navy text-white">
        <div className="container text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Modernise Your Financial Infrastructure</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">Let&apos;s discuss how secure, compliant technology can accelerate your financial services.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="accent" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />} asChild>
              <Link href="/contact">Start a Project</Link>
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10" asChild>
              <Link href="/industries">View All Industries</Link>
            </Button>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
