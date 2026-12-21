import { Metadata } from "next";
import { MainLayout } from "@/components/layout";
import { Button } from "@/components/ui";
import { ArrowRight, Code, CheckCircle2, Layers, BugOff, Eye } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Custom Software Engineering",
  description: "Bespoke applications tailored to your unique business processes. From requirement analysis to deployment and beyond.",
};

const capabilities = [
  "Full-cycle custom application development",
  "Legacy system modernisation and migration",
  "API-first architecture and microservices",
  "Database design and optimisation",
  "Third-party system integration",
  "Performance engineering and scaling",
  "Security hardening and compliance",
  "Technical debt reduction",
];

const process = [
  { step: "01", title: "Discovery & Analysis", description: "Deep dive into your business processes, pain points, and technical requirements." },
  { step: "02", title: "Architecture & Design", description: "Technical architecture, data models, API contracts, and UI/UX design." },
  { step: "03", title: "Development", description: "Iterative development with continuous integration and code reviews." },
  { step: "04", title: "Testing & QA", description: "Automated testing, security audits, performance benchmarks, and UAT." },
  { step: "05", title: "Deployment & Launch", description: "Production deployment, monitoring setup, and go-live support." },
  { step: "06", title: "Ongoing Support", description: "Maintenance, updates, feature enhancements, and strategic guidance." },
];

export default function CustomSoftwarePage() {
  return (
    <MainLayout>
      {/* Hero */}
      <section className="bg-navy text-white pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/20 text-orange text-sm font-medium mb-6">
              Service
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Custom Software Engineering
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Bespoke applications tailored to your unique business processes. From requirement analysis to deployment and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* Business Problem */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6">The Business Problem</h2>
            <div className="prose text-text-secondary space-y-4">
              <p>Off-the-shelf software often forces businesses to adapt their processes to the tool, creating inefficiencies, workarounds, and competitive disadvantages.</p>
              <p>Organisations with unique workflows, complex regulatory requirements, or specific integration needs find that generic solutions cannot accommodate their operations without significant compromise.</p>
              <p>Legacy systems accumulate technical debt, become security risks, and hinder the ability to respond to market changes quickly.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="section bg-light-bg">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6">Our Solution</h2>
            <div className="prose text-text-secondary space-y-4 mb-8">
              <p>We engineer custom software that fits your business — not the other way around. Our approach combines deep domain understanding with modern engineering practices to deliver solutions that are purpose-built for your operations.</p>
              <p>Every project follows our structured development lifecycle, ensuring transparency, quality, and predictable delivery.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              {capabilities.map((capability, index) => (
                <div key={capability} className="flex gap-3 p-4 bg-white rounded-card border border-border">
                  <CheckCircle2 className="w-5 h-5 text-orange flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-charcoal">{capability}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6 text-center">Our Development Process</h2>
            <div className="space-y-6">
              {process.map((item) => (
                <div key={item.step} className="flex gap-4 p-6 rounded-card border border-border bg-white hover:border-orange/50 hover:shadow-lg transition-all duration-300">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-orange-light flex items-center justify-center text-orange font-bold text-lg">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-charcoal mb-1">{item.title}</h3>
                    <p className="text-text-secondary">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Differentiators */}
      <section className="section bg-light-bg">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6 text-center">Why Choose VerveVector for Custom Software</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: Code, title: "Modern Technology Stack", desc: "TypeScript, React, Node.js, Go, Python, PostgreSQL, Kubernetes — chosen for your needs, not our preferences." },
                { icon: Layers, title: "Scalable Architecture", desc: "Modular, maintainable systems designed to evolve with your business over years, not months." },
                { icon: BugOff, title: "Quality Built In", desc: "TDD, automated testing, code reviews, security scanning, and performance profiling at every stage." },
                { icon: Eye, title: "Transparent Delivery", desc: "Regular demos, accessible project boards, clear documentation, and no hidden surprises." },
              ].map((item, index) => (
                <div key={item.title} className="p-6 rounded-card border border-border bg-white">
                  <div className="w-12 h-12 rounded-xl bg-orange-light flex items-center justify-center text-orange mb-4">
                    <item.icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-charcoal mb-2">{item.title}</h3>
                  <p className="text-text-secondary">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-navy text-white">
        <div className="container text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Ready to Build Your Custom Solution?</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's discuss how tailored software can transform your operations and give you a competitive edge.
          </p>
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