import { Metadata } from "next";
import { MainLayout } from "@/components/layout";
import { Button } from "@/components/ui";
import { ArrowRight, Users, Shield, Database, BarChart3, CreditCard, Zap } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Workforce Technology",
  description: "Human capital management solutions for the modern workplace — HR systems, payroll, employee management, and workforce analytics.",
};

const capabilities = [
  { icon: Users, title: "HR Management Systems", desc: "Employee records, onboarding, offboarding, org charts, document management, and self-service." },
  { icon: CreditCard, title: "Payroll & Compensation", desc: "Multi-country payroll, tax compliance, benefits administration, bonuses, and equity management." },
  { icon: Shield, title: "Talent Acquisition & Management", desc: "ATS, recruitment marketing, onboarding, performance, succession, and learning." },
  { icon: BarChart3, title: "Workforce Analytics & Planning", desc: "Headcount planning, turnover analysis, diversity metrics, compensation benchmarking, and predictive attrition." },
  { icon: Database, title: "Time, Attendance & Scheduling", desc: "Shift planning, time tracking, leave management, overtime, and labour law compliance." },
  { icon: Zap, title: "Employee Experience Platforms", desc: "Engagement surveys, recognition, internal communications, wellbeing, and digital workplace." },
];

export default function WorkforcePage() {
  return (
    <MainLayout>
      <section className="bg-navy text-white pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/20 text-orange text-sm font-medium mb-6">Industry</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Workforce Technology</h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">Human capital management solutions for the modern workplace.</p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6">The Business Problem</h2>
          <div className="prose text-text-secondary space-y-4">
            <p>HR and payroll are often managed through disconnected systems — spreadsheets, legacy software, and manual processes.</p>
            <p>Compliance risk increases with geographic expansion. Employee expectations for consumer-grade experiences aren't met. Data-driven workforce decisions are impossible without unified analytics.</p>
            <p>Administrative burden on HR teams prevents strategic focus. Payroll errors damage trust and incur penalties.</p>
          </div>
        </div>
      </section>

      <section className="section bg-light-bg">
        <div className="container max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6">Our Solution</h2>
          <div className="prose text-text-secondary space-y-4 mb-8">
            <p>We build workforce technology that unifies HR, payroll, talent, and analytics into a single platform. Configurable for local compliance. Designed for employee self-service. Built for strategic decision-making.</p>
            <p>From SMEs to multi-national enterprises, we understand the complexity of global workforce management.</p>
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
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Empower Your Workforce</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">Let&apos;s discuss how unified HR and payroll technology can transform your people operations.</p>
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
