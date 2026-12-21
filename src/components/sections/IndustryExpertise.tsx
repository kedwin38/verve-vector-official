"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface IndustryExpertiseProps {
  className?: string;
}

const industries = [
  {
    name: "Retail & Commerce Technology",
    href: "/industries/retail-commerce",
    featured: true,
    capabilities: ["E-commerce", "POS", "Inventory", "Order Management", "Retail Analytics"],
    description: "From e-commerce infrastructure and point-of-sale systems to inventory management, order processing and retail intelligence.",
  },
  {
    name: "Financial & Fintech Technology",
    href: "/industries/financial-technology",
    capabilities: ["Financial Systems", "Payment Integrations", "Transaction Management", "Financial Automation"],
    description: "Secure, compliant financial systems and payment solutions for modern finance.",
  },
  {
    name: "Healthcare Technology",
    href: "/industries/healthcare",
    capabilities: ["Hospital Information Systems", "Diagnostic Management", "Healthcare Workflows", "Patient Information Systems"],
    description: "Digital health solutions that improve patient care and operational efficiency.",
  },
  {
    name: "Education Technology",
    href: "/industries/education",
    capabilities: ["School Management", "Student Information Systems", "Learning Platforms", "Institutional Portals"],
    description: "Technology that enhances learning experiences and institutional operations.",
  },
  {
    name: "Workforce Technology",
    href: "/industries/workforce",
    capabilities: ["HR Systems", "Payroll", "Employee Management", "Workforce Analytics"],
    description: "Human capital management solutions for the modern workplace.",
  },
  {
    name: "Enterprise Technology",
    href: "/industries/enterprise",
    capabilities: ["ERP", "Business Automation", "Custom Operational Systems", "Enterprise Integrations"],
    description: "Large-scale systems that connect and optimise complex organisations.",
  },
];

export function IndustryExpertise({ className }: IndustryExpertiseProps) {
  return (
    <section
      className={cn("section bg-white", className)}
      aria-labelledby="industries-heading"
    >
      <div className="container">
        <header className="text-center max-w-3xl mx-auto mb-16">
          <h2 id="industries-heading" className="text-3xl sm:text-4xl font-bold text-charcoal mb-4">
            Industry Expertise
          </h2>
          <p className="text-lg text-text-secondary">
            Deep domain knowledge across six key sectors. We understand the unique challenges and opportunities in each.
          </p>
        </header>

        <div className="space-y-8">
          {industries.map((industry, index) => (
            <article
              key={industry.name}
              className={cn(
                "relative p-6 lg:p-8 rounded-card border transition-all duration-300 animate-slide-up",
                industry.featured
                  ? "border-orange/50 bg-orange/5 shadow-lg"
                  : "border-border bg-white hover:border-orange/50 hover:shadow-lg"
              )}
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              {industry.featured && (
                <span className="absolute -top-3 left-6 badge-accent text-sm">
                  Strategic Focus
                </span>
              )}
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr_1fr] gap-6 lg:gap-8 items-center">
                <div className="text-center lg:text-left">
                  <h3 className="text-2xl font-bold text-charcoal mb-2">
                    <Link href={industry.href} className="hover:text-orange transition-colors">
                      {industry.name}
                    </Link>
                  </h3>
                  <p className="text-text-secondary">{industry.description}</p>
                </div>
                <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                  {industry.capabilities.map((capability) => (
                    <span
                      key={capability}
                      className="px-3 py-1 text-sm font-medium rounded-full bg-light-bg text-charcoal border border-border"
                    >
                      {capability}
                    </span>
                  ))}
                </div>
                <div className="text-center lg:text-right">
                  <Link
                    href={industry.href}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-orange transition-colors"
                  >
                    Explore
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}