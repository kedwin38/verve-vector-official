import { Metadata } from "next";
import { MainLayout } from "@/components/layout";
import { Button } from "@/components/ui";
import { ArrowRight, Cloud, CheckCircle2, Server, Shield, DollarSign } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cloud Solutions",
  description: "Scalable cloud infrastructure, migration, DevOps, and cloud-native architecture for modern applications.",
};

const capabilities = [
  { icon: Cloud, title: "Cloud Architecture & Migration", desc: "AWS, Azure, GCP — assessment, planning, migration, and optimisation." },
  { icon: Server, title: "DevOps & CI/CD", desc: "Automated pipelines, infrastructure as code, container orchestration, and GitOps." },
  { icon: Shield, title: "Cloud Security & Compliance", desc: "Identity management, encryption, monitoring, SOC2, ISO27001, GDPR readiness." },
  { icon: DollarSign, title: "Cost Optimisation", desc: "Right-sizing, reserved instances, spot instances, FinOps practices, and billing visibility." },
  { icon: CheckCircle2, title: "Serverless & Edge Computing", desc: "Functions, edge runtime, event-driven architectures, and low-latency global deployment." },
  { icon: Cloud, title: "Multi-Cloud & Hybrid", desc: "Portable workloads, unified management, disaster recovery, and vendor independence." },
];

export default function CloudSolutionsPage() {
  return (
    <MainLayout>
      <section className="bg-navy text-white pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/20 text-orange text-sm font-medium mb-6">Service</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Cloud Solutions</h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">Scalable cloud infrastructure, migration, DevOps, and cloud-native architecture for modern applications.</p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6">The Business Problem</h2>
          <div className="prose text-text-secondary space-y-4">
            <p>Cloud adoption is often reactive — leading to sprawl, security gaps, unpredictable costs, and operational complexity.</p>
            <p>Teams lack deep cloud expertise. Migrations stall. Security posture is unclear. Costs spiral without governance. Applications aren't cloud-native and don't leverage cloud advantages.</p>
            <p>Vendor lock-in limits negotiating power and architectural flexibility.</p>
          </div>
        </div>
      </section>

      <section className="section bg-light-bg">
        <div className="container max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6">Our Solution</h2>
          <div className="prose text-text-secondary space-y-4 mb-8">
            <p>We bring structure to cloud adoption. From initial assessment through migration, optimisation, and ongoing operations — we architect for security, cost-efficiency, and developer velocity.</p>
            <p>Cloud-agnostic principles. Infrastructure as code. Automated everything. Measurable outcomes.</p>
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
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Modernise Your Infrastructure</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">Let's discuss how cloud-native architecture can accelerate delivery and reduce operational overhead.</p>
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