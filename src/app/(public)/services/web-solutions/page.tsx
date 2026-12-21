import { Metadata } from "next";
import { MainLayout } from "@/components/layout";
import { Button } from "@/components/ui";
import { ArrowRight, Globe, CheckCircle2, Smartphone, Zap, Shield } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Web & Digital Solutions",
  description: "Modern web applications, progressive web apps, and digital platforms built for performance and user experience.",
};

const capabilities = [
  { icon: Globe, title: "Web Applications", desc: "React, Next.js, TypeScript — scalable SPAs and server-rendered applications." },
  { icon: Smartphone, title: "Progressive Web Apps", desc: "Offline-capable, installable web apps with native-like experience." },
  { icon: Zap, title: "Performance Engineering", desc: "Core Web Vitals optimisation, lazy loading, caching strategies, and CDN configuration." },
  { icon: Shield, title: "Security & Accessibility", desc: "OWASP compliance, WCAG AA, authentication, authorisation, and data protection." },
  { icon: CheckCircle2, title: "E-commerce Platforms", desc: "Custom cart, checkout, payment integration, inventory sync, and order management." },
  { icon: Globe, title: "Digital Platforms & Portals", desc: "Multi-tenant portals, customer dashboards, partner portals, and community platforms." },
];

export default function WebSolutionsPage() {
  return (
    <MainLayout>
      <section className="bg-navy text-white pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/20 text-orange text-sm font-medium mb-6">Service</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Web & Digital Solutions</h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">Modern web applications, progressive web apps, and digital platforms built for performance and user experience.</p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6">The Business Problem</h2>
          <div className="prose text-text-secondary space-y-4">
            <p>Many businesses have web presences that are slow, difficult to maintain, insecure, or simply don't work well on mobile devices.</p>
            <p>Legacy websites built on outdated platforms accumulate technical debt. Poor performance drives away users. Security vulnerabilities put data at risk. Accessibility gaps exclude users and create legal exposure.</p>
            <p>Template-based solutions limit differentiation and cannot accommodate unique business requirements.</p>
          </div>
        </div>
      </section>

      <section className="section bg-light-bg">
        <div className="container max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6">Our Solution</h2>
          <div className="prose text-text-secondary space-y-4 mb-8">
            <p>We build modern web solutions using current best practices: server-side rendering, static generation, edge computing, and progressive enhancement. Every project is architected for performance, security, and maintainability from day one.</p>
            <p>We don't use templates. Every interface is designed for your users, your brand, and your business goals.</p>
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
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Transform Your Web Presence</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">Let&apos;s discuss how a modern web solution can improve user engagement, conversion, and operational efficiency.</p>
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
