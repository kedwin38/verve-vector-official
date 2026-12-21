"use client";

import * as React from "react";
import { ServiceCard } from "./ServiceCard";
import { cn } from "@/lib/utils";

interface CoreServicesProps {
  className?: string;
}

const services = [
  {
    title: "Custom Software Engineering",
    description: "Bespoke applications tailored to your unique business processes. From requirement analysis to deployment and beyond.",
    href: "/services/custom-software",
    icon: "code" as const,
  },
  {
    title: "Cloud & AI Solutions",
    description: "Scalable cloud infrastructure and intelligent AI/ML implementations that drive automation and insights.",
    href: "/services/cloud-solutions",
    icon: "cloud" as const,
  },
  {
    title: "Business & Enterprise Systems",
    description: "ERP, CRM, HR, payroll, and operational systems that streamline workflows across your organisation.",
    href: "/services/business-systems",
    icon: "building" as const,
  },
  {
    title: "Web & Digital Solutions",
    description: "Modern web applications, progressive web apps, and digital platforms built for performance and user experience.",
    href: "/services/web-solutions",
    icon: "globe" as const,
  },
];

export function CoreServices({ className }: CoreServicesProps) {
  return (
    <section
      className={cn("section bg-light-bg", className)}
      aria-labelledby="core-services-heading"
    >
      <div className="container">
        <header className="text-center max-w-3xl mx-auto mb-16">
          <h2 id="core-services-heading" className="text-3xl sm:text-4xl font-bold text-charcoal mb-4">
            Turning Ideas into Intelligent Solutions.
          </h2>
          <p className="text-lg text-text-secondary">
            Four principal service categories covering the full spectrum of software engineering and systems development.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              {...service}
              delay={(index + 1) * 100}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-text-secondary mb-4">
            Looking for something more specific?
          </p>
          <a
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-orange transition-colors"
          >
            View All Services
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}