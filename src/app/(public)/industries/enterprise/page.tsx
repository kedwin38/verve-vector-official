import { Metadata } from "next";
import { MainLayout } from "@/components/layout";
import { Button } from "@/components/ui";
import { ArrowRight, Building2, Shield, Database, Cpu, GitBranch, Zap } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Enterprise Technology",
  description: "Large-scale systems that connect and optimise complex organisations — ERP, business automation, custom operational systems, and enterprise integrations.",
};

const capabilities = [
  { icon: Building2, title: "Enterprise Resource Planning (ERP)", desc: "Finance, supply chain, manufacturing, projects, and analytics in a unified platform." },
  { icon: Cpu, title: "Business Process Automation", desc: "RPA, workflow engines, decision automation, and low-code/no-code enablement." },
  { icon: Database, title: "Custom Operational Systems", desc: "Mission-critical systems for logistics, field operations, asset management, and facilities." },
  { icon: GitBranch, title: "Enterprise Integration & Middleware", desc: "ESB, API management, event streaming, service mesh, and legacy modernisation." },
  { icon: Shield, title: "Governance, Risk & Compliance", desc: "Policy management, audit automation, risk assessment, and regulatory reporting." },
  { icon: Zap, title: "Digital Workplace & Collaboration", desc: "Intranets, knowledge management, team collaboration, and employee productivity platforms." },
];

export default function EnterprisePage() {
  return (
    <MainLayout>
      <section className="bg-navy text-white pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/20 text-orange text-sm font-medium mb-6">Industry</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Enterprise Technology</h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">Large-scale systems that connect and optimise complex organisations.</p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6">The Business Problem</h2>
          <div className="prose text-text-secondary space-y-4">
            <p>Large organisations operate with hundreds of applications across business units. Integration debt accumulates. Data consistency is a myth. Change is slow and risky.</p>
            <p>Monolithic ERPs are expensive to customise and upgrade. Shadow IT proliferates. Security posture is fragmented. Digital transformation stalls at pilot stage.</p>
            <p>Technical debt consumes 80% of IT budgets. Innovation gets squeezed out.</p>
          </div>
        </div>
      </section>

      <section className="section bg-light-bg">
        <div className="container max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6">Our Solution</h2>
          <div className="prose text-text-secondary space-y-4 mb-8">
            <p>We architect enterprise technology for the long term. Modular, API-first, cloud-native where appropriate, hybrid where required. We reduce complexity through abstraction layers, not by ignoring it.</p>
            <p>Whether modernising a core ERP, building an integration platform, or automating critical workflows — we deliver systems that the business can actually change.</p>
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
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Architect for Scale and Change</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">Let's discuss how enterprise technology can reduce complexity and accelerate your organisation.</p>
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