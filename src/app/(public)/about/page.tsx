import { Metadata } from "next";
import { MainLayout } from "@/components/layout";
import { Button } from "@/components/ui";
import { ArrowRight, Target, Lightbulb, Layers, Heart, Globe } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about VerveVector Technologies — our engineering philosophy, mission, and commitment to delivering intelligent systems that transform businesses.",
};

const values = [
  { icon: Target, title: "Engineering Excellence", desc: "We hold ourselves to the highest technical standards. Code quality, architecture, and maintainability are non-negotiable." },
  { icon: Lightbulb, title: "Intelligent Solutions", desc: "We don't just build features — we solve problems. Every line of code serves a business purpose." },
  { icon: Layers, title: "Structured Approach", desc: "Predictable delivery through defined processes, clear communication, and transparent project management." },
  { icon: Heart, title: "Client Partnership", desc: "We succeed when our clients succeed. Long-term relationships built on trust, results, and mutual respect." },
  { icon: Globe, title: "Commercial Awareness", desc: "We understand business — ROI, time-to-market, competitive advantage, and sustainable growth." },
];

const principles = [
  "Solve the right problem, not just the stated problem",
  "Prefer boring technology that works over exciting technology that might",
  "Build for change — requirements will evolve",
  "Automate everything that can be automated",
  "Security and privacy by design, not afterthought",
  "Document decisions, not just code",
  "Measure what matters — business outcomes, not vanity metrics",
  "Continuous learning — the best engineers are students first",
];

export default function AboutPage() {
  return (
    <MainLayout>
      <section className="bg-navy text-white pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/20 text-orange text-sm font-medium mb-6">
              Who We Are
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              VerveVector Technologies
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Intelligent Systems Engineering — delivering frontier solutions with confidence.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6">Our Mission</h2>
          <div className="prose text-text-secondary space-y-4 mb-12">
            <p>To engineer intelligent software, enterprise systems, and digital solutions that transform how businesses operate.</p>
            <p>We believe technology should be an enabler — not a constraint. Every organisation deserves systems that fit their unique processes, scale with their growth, and provide a genuine competitive advantage.</p>
            <p>We achieve this through deep technical expertise, structured engineering practices, and a genuine commitment to our clients' success.</p>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6">Our Engineering Philosophy</h2>
          <div className="prose text-text-secondary space-y-4 mb-12">
            <p>We approach every engagement as engineers first, vendors second. This means:</p>
            <ul className="list-disc list-inside space-y-2">
              {principles.map((principle) => (
                <li key={principle}>{principle}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section bg-light-bg">
        <div className="container">
          <header className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-4">Our Values</h2>
            <p className="text-lg text-text-secondary">The principles that guide every decision and every interaction.</p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="p-6 rounded-card border border-border bg-white hover:border-orange/50 hover:shadow-lg transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${(index + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-orange-light flex items-center justify-center text-orange mb-4">
                  <value.icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-charcoal mb-2">{value.title}</h3>
                <p className="text-text-secondary">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6 text-center">What We Engineer</h2>
          <div className="prose text-text-secondary space-y-4 mb-12">
            <p>We develop custom software applications, enterprise and business management systems, retail and e-commerce infrastructure, human resource and payroll systems, financial and operational systems, healthcare information systems, education management solutions, artificial intelligence applications, business automation tools, web applications and digital platforms, cloud-based systems and integrations, and bespoke software tailored to specific organisational requirements.</p>
            <p>We do not artificially restrict our engineering capabilities to a single industry. Our expertise spans the full spectrum of software engineering and systems development.</p>
          </div>
        </div>
      </section>

      <section className="section bg-navy text-white">
        <div className="container text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Let's Build Something Together</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Whether you have a specific project in mind or are exploring possibilities, we'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="accent" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />} asChild>
              <Link href="/contact">Start a Conversation</Link>
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10" asChild>
              <Link href="/services">View Our Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}