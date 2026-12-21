import { Metadata } from "next";
import { MainLayout } from "@/components/layout";
import { Button } from "@/components/ui";
import { ArrowRight, GraduationCap, Shield, Database, Users, BookOpen, Zap } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Education Technology",
  description: "Technology that enhances learning experiences and institutional operations — school management, student systems, learning platforms, and portals.",
};

const capabilities = [
  { icon: GraduationCap, title: "School & Campus Management", desc: "Admissions, enrollment, scheduling, attendance, grading, fees, and communication." },
  { icon: Users, title: "Student Information Systems (SIS)", desc: "Complete student lifecycle: records, transcripts, academic progress, alumni, and analytics." },
  { icon: BookOpen, title: "Learning Management & Platforms", desc: "LMS, course authoring, assessments, virtual classrooms, content libraries, and mobile learning." },
  { icon: Database, title: "Institutional Portals & Analytics", desc: "Faculty portals, parent portals, dashboards, reporting, accreditation support, and BI." },
  { icon: Shield, title: "Compliance & Data Privacy", desc: "FERPA, GDPR, student data protection, consent management, and audit trails." },
  { icon: Zap, title: "Integration & Interoperability", desc: "SIS-LMS sync, library systems, finance integration, identity management, and SSO." },
];

export default function EducationPage() {
  return (
    <MainLayout>
      <section className="bg-navy text-white pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/20 text-orange text-sm font-medium mb-6">Industry</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Education Technology</h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">Technology that enhances learning experiences and institutional operations.</p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6">The Business Problem</h2>
          <div className="prose text-text-secondary space-y-4">
            <p>Educational institutions manage complex operations with limited IT resources. Disparate systems for admissions, academics, finance, and student life create data silos.</p>
            <p>Paper-based processes persist. Faculty and students expect modern digital experiences. Compliance requirements (FERPA, accreditation) add complexity. Budgets are constrained.</p>
            <p>Legacy SIS platforms are rigid, expensive to customise, and difficult to integrate with modern learning tools.</p>
          </div>
        </div>
      </section>

      <section className="section bg-light-bg">
        <div className="container max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6">Our Solution</h2>
          <div className="prose text-text-secondary space-y-4 mb-8">
            <p>We build education technology that serves the entire institution — administrators, faculty, students, and parents. Unified platforms that reduce administrative burden and enhance the learning experience.</p>
            <p>From K-12 districts to universities and training organisations, we understand the academic calendar, regulatory landscape, and stakeholder needs.</p>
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
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Modernise Education Delivery</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">Let's discuss how technology can improve learning outcomes and institutional efficiency.</p>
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