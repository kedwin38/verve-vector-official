import { Metadata } from "next";
import { MainLayout } from "@/components/layout";
import { Button } from "@/components/ui";
import { ArrowRight, Link2, CheckCircle2, Server, Database, Shield } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Integrations & APIs",
  description: "Seamless system integration, API development, and middleware solutions that connect your technology ecosystem.",
};

const capabilities = [
  { icon: Link2, title: "API Development & Management", desc: "REST, GraphQL, gRPC — design, documentation, versioning, rate limiting, and developer portals." },
  { icon: Server, title: "System Integration", desc: "ERP, CRM, POS, payment gateways, logistics, and third-party SaaS connectivity." },
  { icon: Database, title: "Data Integration & ETL", desc: "Real-time and batch data pipelines, CDC, data warehousing, and synchronisation." },
  { icon: Shield, title: "Security & Governance", desc: "OAuth2, OpenID Connect, API gateways, threat protection, and audit logging." },
  { icon: CheckCircle2, title: "Legacy Modernisation", desc: "Strangler fig pattern, API facades, service mesh, and gradual migration strategies." },
  { icon: Link2, title: "Event-Driven Architecture", desc: "Message queues, event streaming, webhooks, and asynchronous workflows." },
];

export default function IntegrationsPage() {
  return (
    <MainLayout>
      <section className="bg-navy text-white pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/20 text-orange text-sm font-medium mb-6">Service</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Integrations & APIs</h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">Seamless system integration, API development, and middleware solutions that connect your technology ecosystem.</p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6">The Business Problem</h2>
          <div className="prose text-text-secondary space-y-4">
            <p>Organisations run on dozens of disconnected systems. Data doesn't flow. Manual workarounds bridge gaps. Changes in one system break others.</p>
            <p>Point-to-point integrations create spaghetti architecture. No single source of truth. Scaling becomes impossible. Security is inconsistent across connections.</p>
            <p>Vendor APIs change. Legacy systems lack APIs entirely. Integration projects stall due to complexity.</p>
          </div>
        </div>
      </section>

      <section className="section bg-light-bg">
        <div className="container max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6">Our Solution</h2>
          <div className="prose text-text-secondary space-y-4 mb-8">
            <p>We design integration architectures that are maintainable, secure, and scalable. API-first design. Centralised governance. Event-driven where appropriate. Synchronous where required.</p>
            <p>We connect your ecosystem — whether modern SaaS, legacy on-premise, or custom-built systems.</p>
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
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Connect Your Technology Ecosystem</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">Let&apos;s discuss how integration architecture can eliminate silos and unlock new capabilities.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="accent" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />} asChild>
              <Link href="/contact">Start a Project</Link>
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10" asChild>
              <Link href="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
