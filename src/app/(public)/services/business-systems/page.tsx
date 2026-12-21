import { Metadata } from "next";
import { MainLayout } from "@/components/layout";
import { Button } from "@/components/ui";
import { ArrowRight, Building2, CheckCircle2, Database, Users, BarChart3 } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Business & Enterprise Systems",
  description: "ERP, CRM, HR, payroll, and operational systems that streamline workflows across your organisation.",
};

const systems = [
  { icon: Building2, title: "ERP Systems", desc: "Integrated enterprise resource planning for finance, operations, supply chain, and manufacturing." },
  { icon: Users, title: "HR & Payroll Systems", desc: "Complete human capital management: recruitment, onboarding, payroll, benefits, performance, and compliance." },
  { icon: Database, title: "CRM & Customer Management", desc: "Customer relationship management with sales pipeline, service tickets, marketing automation, and analytics." },
  { icon: BarChart3, title: "Business Intelligence", desc: "Dashboards, reporting, KPI tracking, and predictive analytics for data-driven decisions." },
  { icon: CheckCircle2, title: "Workflow Automation", desc: "Process automation, approval chains, document management, and cross-departmental workflows." },
  { icon: Database, title: "Custom Operational Systems", desc: "Tailored systems for inventory, procurement, project management, and field operations." },
];

export default function BusinessSystemsPage() {
  return (
    <MainLayout>
      <section className="bg-navy text-white pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/20 text-orange text-sm font-medium mb-6">Service</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Business & Enterprise Systems</h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">ERP, CRM, HR, payroll, and operational systems that streamline workflows across your organisation.</p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6">The Business Problem</h2>
          <div className="prose text-text-secondary space-y-4">
            <p>Organisations often operate with disconnected systems: finance uses one tool, HR another, operations a third. Data silos create duplication, errors, and slow decision-making.</p>
            <p>Spreadsheet-dependent processes don't scale. Manual data entry introduces errors. Lack of real-time visibility hampers agility. Compliance becomes a nightmare when data is fragmented.</p>
            <p>Off-the-shelf ERP implementations are expensive, rigid, and often require businesses to change their processes to fit the software.</p>
          </div>
        </div>
      </section>

      <section className="section bg-light-bg">
        <div className="container max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6">Our Solution</h2>
          <div className="prose text-text-secondary space-y-4 mb-8">
            <p>We build and integrate business systems that connect your organisation. Whether implementing a modular ERP, deploying HR and payroll, or creating custom operational workflows — we focus on integration, usability, and scalability.</p>
            <p>Our approach: understand your processes first, then engineer systems that enhance them — not replace them with rigid workflows.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
            {systems.map((system) => (
              <div key={system.title} className="p-6 rounded-card border border-border bg-white hover:border-orange/50 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-orange-light flex items-center justify-center text-orange mb-4">
                  <system.icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-charcoal mb-2">{system.title}</h3>
                <p className="text-text-secondary">{system.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-navy text-white">
        <div className="container text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Streamline Your Operations</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">Let's discuss how integrated business systems can eliminate silos and accelerate your organisation.</p>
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