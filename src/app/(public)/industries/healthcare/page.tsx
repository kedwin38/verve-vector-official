import { Metadata } from "next";
import { MainLayout } from "@/components/layout";
import { Button } from "@/components/ui";
import { ArrowRight, HeartPulse, Shield, Database, Users, FileText, Zap } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Healthcare Technology",
  description: "Digital health solutions that improve patient care and operational efficiency — HIS, diagnostics, workflows, and patient systems.",
};

const capabilities = [
  { icon: HeartPulse, title: "Hospital Information Systems (HIS)", desc: "Patient administration, clinical documentation, scheduling, bed management, and discharge planning." },
  { icon: FileText, title: "Diagnostic & Laboratory Management", desc: "LIMS, RIS, PACS integration, result reporting, and quality control workflows." },
  { icon: Users, title: "Clinical Workflows & Pathways", desc: "Care pathways, order sets, clinical decision support, and multidisciplinary coordination." },
  { icon: Database, title: "Patient Information & Portals", desc: "EHR/EMR, patient portals, telehealth, consent management, and health information exchange." },
  { icon: Shield, title: "Compliance & Security", desc: "HIPAA, HL7 FHIR, audit trails, role-based access, encryption, and data residency." },
  { icon: Zap, title: "Interoperability & Integration", desc: "FHIR APIs, HL7 v2/v3, CCD/CDA, device integration, and national health registries." },
];

export default function HealthcarePage() {
  return (
    <MainLayout>
      <section className="bg-navy text-white pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/20 text-orange text-sm font-medium mb-6">Industry</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Healthcare Technology</h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">Digital health solutions that improve patient care and operational efficiency.</p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6">The Business Problem</h2>
          <div className="prose text-text-secondary space-y-4">
            <p>Healthcare organisations face rising costs, regulatory complexity, clinician burnout, and patient expectations for digital experiences.</p>
            <p>Legacy systems are fragmented — clinical, administrative, and financial data live in separate silos. Paper-based processes persist. Interoperability is limited. Security incidents are costly.</p>
            <p>Clinicians spend more time on documentation than patient care. Patients struggle to access their own health information.</p>
          </div>
        </div>
      </section>

      <section className="section bg-light-bg">
        <div className="container max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6">Our Solution</h2>
          <div className="prose text-text-secondary space-y-4 mb-8">
            <p>We build healthcare technology that puts patients and clinicians first. Standards-based (FHIR, HL7), secure by design, and clinically validated. We understand workflows — not just features.</p>
            <p>From hospital-wide HIS implementations to specialised diagnostic platforms, we deliver systems that improve outcomes and efficiency.</p>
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
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Transform Healthcare Delivery</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">Let's discuss how digital health solutions can improve patient outcomes and operational performance.</p>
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