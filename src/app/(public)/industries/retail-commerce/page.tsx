import { Metadata } from "next";
import { MainLayout } from "@/components/layout";
import { Button } from "@/components/ui";
import { ArrowRight, ShoppingCart, Package, Truck, ClipboardList, Building2, BarChart3, Users, CreditCard, Settings, Database, Zap } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Retail & Commerce Technology",
  description: "From e-commerce infrastructure and POS systems to inventory management, order processing and retail intelligence — we engineer solutions for modern commerce.",
};

const retailSystems = [
  { icon: ShoppingCart, title: "E-commerce Platforms", desc: "Headless commerce, multi-vendor marketplaces, B2B portals, subscription commerce, and omnichannel retail." },
  { icon: Package, title: "Point-of-Sale (POS) Systems", desc: "Modern POS with offline capability, inventory sync, customer profiles, loyalty, and multi-location management." },
  { icon: Truck, title: "Inventory & Warehouse Management", desc: "Real-time stock tracking, multi-warehouse, batch/serial tracking, automated reordering, and demand forecasting." },
  { icon: ClipboardList, title: "Order Management Systems (OMS)", desc: "Unified order capture, routing, fulfilment orchestration, returns management, and customer communications." },
  { icon: Building2, title: "Multi-Branch & Franchise Operations", desc: "Centralised control with branch autonomy: pricing, promotions, inventory transfer, and consolidated reporting." },
  { icon: BarChart3, title: "Retail Analytics & Business Intelligence", desc: "Sales dashboards, customer segmentation, basket analysis, predictive modelling, and KPI monitoring." },
  { icon: Users, title: "Customer Relationship & Loyalty", desc: "Unified customer profiles, loyalty programmes, personalised marketing, and omnichannel engagement." },
  { icon: CreditCard, title: "Payment Integrations", desc: "Multi-acquirer routing, tokenisation, PCI compliance, alternative payments, and reconciliation." },
  { icon: Settings, title: "Product & Catalogue Management", desc: "PIM, variant management, dynamic pricing, promotions engine, and channel syndication." },
  { icon: Database, title: "Supply Chain & Procurement", desc: "Vendor portals, purchase orders, receiving, three-way matching, and supplier performance." },
  { icon: Zap, title: "Integration Middleware", desc: "ERP connectors, marketplace APIs, logistics integrations, and event-driven architecture." },
];

const workflows = [
  { step: 1, title: "Customer Journey", systems: ["E-commerce", "POS", "CRM", "Loyalty"], desc: "Unified experience across web, mobile, and in-store." },
  { step: 2, title: "Order Processing", systems: ["OMS", "Inventory", "Payments", "Warehouse"], desc: "Capture → Validate → Route → Fulfil → Track." },
  { step: 3, title: "Fulfilment & Logistics", systems: ["WMS", "Shipping", "Returns", "Notifications"], desc: "Pick → Pack → Ship → Deliver → Return handling." },
  { step: 4, title: "Intelligence & Growth", systems: ["Analytics", "BI", "Forecasting", "Marketing"], desc: "Measure → Analyse → Predict → Optimise → Scale." },
];

export default function RetailCommercePage() {
  return (
    <MainLayout>
      <section className="bg-navy text-white pt-32 pb-16 lg:pt-40 lg:pb-24 relative overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23FFFFFF" fill-opacity="0.02"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" />
        </div>
        <div className="container relative">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/20 text-orange text-sm font-medium mb-6">
              Strategic Focus Area
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Leading Retail Technology Solutions.
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              From e-commerce infrastructure and point-of-sale systems to inventory management, order processing and retail intelligence, we engineer solutions for modern commerce.
            </p>
          </div>
        </div>
      </section>

      {/* Retail Systems */}
      <section className="section bg-white" aria-labelledby="retail-systems-heading">
        <div className="container">
          <header className="text-center max-w-3xl mx-auto mb-16">
            <h2 id="retail-systems-heading" className="text-2xl sm:text-3xl font-bold text-charcoal mb-4">
              Connected Retail Systems
            </h2>
            <p className="text-lg text-text-secondary">
              Modern retail requires interconnected systems — not isolated applications. We understand the relationships between these systems and how they support end-to-end retail operations.
            </p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {retailSystems.map((system, index) => (
              <article
                key={system.title}
                className="group p-6 lg:p-8 rounded-card border border-border bg-white hover:border-orange/50 hover:shadow-lg transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${(index + 1) * 50}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-orange-light flex items-center justify-center text-orange mb-4 group-hover:bg-orange group-hover:text-white transition-colors duration-300">
                  <system.icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-charcoal mb-2">{system.title}</h3>
                <p className="text-text-secondary">{system.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Operational Workflows */}
      <section className="section bg-light-bg" aria-labelledby="workflows-heading">
        <div className="container">
          <header className="text-center max-w-3xl mx-auto mb-16">
            <h2 id="workflows-heading" className="text-2xl sm:text-3xl font-bold text-charcoal mb-4">
              End-to-End Operational Workflows
            </h2>
            <p className="text-lg text-text-secondary">
              We design solutions around real retail operations — understanding how data and processes flow across the entire value chain.
            </p>
          </header>

          <div className="space-y-8">
            {workflows.map((workflow) => (
              <article
                key={workflow.title}
                className="p-6 lg:p-8 rounded-card border border-border bg-white"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-orange flex items-center justify-center text-white font-bold text-2xl">
                    {workflow.step}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-charcoal mb-2">{workflow.title}</h3>
                    <p className="text-text-secondary mb-4">{workflow.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {workflow.systems.map((system) => (
                        <span
                          key={system}
                          className="px-3 py-1 text-sm font-medium rounded-full bg-orange/10 text-orange border border-orange/20"
                        >
                          {system}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Approach */}
      <section className="section bg-white" aria-labelledby="architecture-heading">
        <div className="container max-w-4xl">
          <header className="text-center mb-16">
            <h2 id="architecture-heading" className="text-2xl sm:text-3xl font-bold text-charcoal mb-4">
              Our Architectural Approach
            </h2>
            <p className="text-lg text-text-secondary">
              We don&apos;t just build features — we architect for the long term.
            </p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { title: "API-First Design", desc: "Every system exposes well-defined APIs, enabling composability and future integrations." },
              { title: "Event-Driven Architecture", desc: "Loose coupling through events — inventory updates, order changes, price adjustments propagate in real-time." },
              { title: "Data Consistency", desc: "Saga patterns, eventual consistency where appropriate, strong consistency where required (payments, inventory)." },
              { title: "Scalability by Default", desc: "Horizontal scaling, caching layers, read replicas, and edge deployment for global performance." },
              { title: "Observability", desc: "Distributed tracing, metrics, logging, and alerting built into every service from day one." },
              { title: "Security & Compliance", desc: "PCI DSS, GDPR, data encryption, audit trails, and role-based access control." },
            ].map((item, index) => (
              <div key={item.title} className="p-6 rounded-card border border-border bg-white hover:border-orange/50 hover:shadow-lg transition-all duration-300 animate-slide-up" style={{ animationDelay: `${(index + 1) * 100}ms` }}>
                <h3 className="text-lg font-bold text-charcoal mb-2">{item.title}</h3>
                <p className="text-text-secondary">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-navy text-white">
        <div className="container text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Ready to Modernise Your Retail Operations?</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Let&apos;s discuss how connected retail technology can unify your operations and drive growth.
          </p>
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
