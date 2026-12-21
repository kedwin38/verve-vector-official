"use client";

import * as React from "react";
import { CheckCircle2, GitBranch, Layers, BugOff, Eye, LifeBuoy } from "lucide-react";
import { cn } from "@/lib/utils";

interface WhyVerveVectorProps {
  className?: string;
}

const differentiators = [
  {
    icon: CheckCircle2,
    title: "Solutions Engineered Around Actual Business Requirements",
    description: "We don't build generic software. Every solution starts with understanding your specific processes, constraints, and objectives.",
  },
  {
    icon: GitBranch,
    title: "Structured Development Processes",
    description: "Predictable delivery through defined phases: discovery, architecture, development, testing, deployment, and support.",
  },
  {
    icon: Layers,
    title: "Scalable Architecture",
    description: "Systems designed to grow with your business — modular, maintainable, and built on proven technology choices.",
  },
  {
    icon: BugOff,
    title: "Quality Assurance and Verification",
    description: "Automated testing, code reviews, security audits, and performance benchmarking at every release.",
  },
  {
    icon: Eye,
    title: "Transparent Project Engagement",
    description: "Clear communication, regular demos, accessible project tracking, and no hidden costs or surprises.",
  },
  {
    icon: LifeBuoy,
    title: "Ongoing Technical Support",
    description: "Post-launch partnership with maintenance, updates, monitoring, and strategic technical guidance.",
  },
];

export function WhyVerveVector({ className }: WhyVerveVectorProps) {
  return (
    <section
      className={cn("section bg-light-bg", className)}
      aria-labelledby="why-heading"
    >
      <div className="container">
        <header className="text-center max-w-3xl mx-auto mb-16">
          <h2 id="why-heading" className="text-3xl sm:text-4xl font-bold text-charcoal mb-4">
            Why VerveVector?
          </h2>
          <p className="text-lg text-text-secondary">
            Our engineering approach combines technical excellence with commercial awareness to deliver lasting value.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {differentiators.map((item, index) => (
            <article
              key={item.title}
              className="group flex gap-4 p-6 lg:p-8 rounded-card border border-border bg-white hover:border-orange/50 hover:shadow-lg transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-orange-light flex items-center justify-center text-orange group-hover:bg-orange group-hover:text-white transition-colors duration-300">
                <item.icon className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-charcoal mb-2">{item.title}</h3>
                <p className="text-text-secondary leading-relaxed">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}