"use client";

import * as React from "react";
import { Shield, Scale, Headphones, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface ConfidenceIndicatorsProps {
  className?: string;
}

const indicators = [
  {
    icon: Shield,
    title: "Trusted Engineering Standards",
    description: "Rigorous quality assurance and verification at every stage of development.",
  },
  {
    icon: Scale,
    title: "Reliable & Scalable Solutions",
    description: "Architecture designed for growth, performance, and long-term maintainability.",
  },
  {
    icon: Headphones,
    title: "Dedicated Technical Support",
    description: "Ongoing partnership with responsive support and proactive maintenance.",
  },
  {
    icon: TrendingUp,
    title: "Built for Business Growth",
    description: "Solutions that evolve with your organisation's changing needs.",
  },
];

export function ConfidenceIndicators({ className }: ConfidenceIndicatorsProps) {
  return (
    <section
      className={cn("section bg-white", className)}
      aria-labelledby="confidence-heading"
    >
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {indicators.map((item, index) => (
            <article
              key={item.title}
              className="group relative p-6 lg:p-8 rounded-card border border-border bg-white hover:border-orange/50 hover:shadow-lg transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange/5 rounded-full translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-orange-light flex items-center justify-center text-orange mb-6 group-hover:bg-orange group-hover:text-white transition-colors duration-300">
                  <item.icon className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-charcoal mb-3">{item.title}</h3>
                <p className="text-text-secondary leading-relaxed">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}