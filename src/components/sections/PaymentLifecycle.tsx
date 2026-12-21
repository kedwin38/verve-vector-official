"use client";

import * as React from "react";
import { Button } from "@/components/ui";
import { ArrowRight, Circle, CheckCircle2, Clock, DollarSign } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaymentLifecycleProps {
  className?: string;
}

const stages = [
  {
    number: "01",
    title: "Project Commencement",
    percentage: "30%",
    description: "Project kickoff, requirements finalisation, architecture design, and development environment setup.",
    details: "Includes a 10% conditional refundable reserve and a 20% earned engineering component for the defined initial engineering stage.",
    icon: DollarSign,
  },
  {
    number: "02",
    title: "Prototype Acceptance",
    percentage: "30%",
    description: "Functional prototype delivered for review. Client validates core workflows, UI/UX, and technical approach.",
    details: "If the prototype is accepted, the 10% reserve becomes part of the contracted project payment. It is not an additional charge.",
    icon: CheckCircle2,
  },
  {
    number: "03",
    title: "Working Product",
    percentage: "30%",
    description: "Full feature implementation, integration testing, user acceptance testing, and deployment preparation.",
    details: "Complete working system deployed to staging environment for final validation.",
    icon: Clock,
  },
  {
    number: "04",
    title: "Final Handover",
    percentage: "10%",
    description: "Production deployment, documentation delivery, knowledge transfer, and project closure.",
    details: "Source code, credentials, and operational guides handed over. Support period begins.",
    icon: Circle,
  },
];

export function PaymentLifecycle({ className }: PaymentLifecycleProps) {
  return (
    <section
      className={cn("section bg-white relative overflow-hidden", className)}
      aria-labelledby="payment-heading"
    >
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange/5 rounded-full blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-navy/5 rounded-full blur-3xl" aria-hidden="true" />

      <div className="container relative">
        <header className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/10 border border-orange/20 text-orange text-sm font-medium mb-6 animate-fade-in">
            Commercial Transparency
          </span>
          <h2 id="payment-heading" className="text-3xl sm:text-4xl font-bold text-charcoal mb-4 animate-slide-up">
            The VerveVector Project Payment Lifecycle.
          </h2>
          <p className="text-lg text-text-secondary animate-slide-up stagger-1">
            Transparent. Structured. Client-focused.
          </p>
        </header>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Connecting line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" aria-hidden="true" />

          <div className="space-y-12 lg:space-y-16">
            {stages.map((stage, index) => (
              <article
                key={stage.title}
                className={cn(
                  "relative animate-slide-up",
                  index % 2 === 0 ? "lg:pl-[55%] lg:pr-8" : "lg:pr-[55%] lg:pl-8"
                )}
                style={{ animationDelay: `${(index + 1) * 150}ms` }}
              >
                {/* Circle marker on timeline */}
                <div className={cn(
                  "hidden lg:block absolute top-8 w-4 h-4 rounded-full border-4 border-white z-10 transition-all duration-300",
                  index % 2 === 0 ? "left-[calc(50%-2px)]" : "right-[calc(50%-2px)]"
                )} aria-hidden="true">
                  <div className="w-full h-full rounded-full bg-orange" />
                </div>

                {/* Stage number */}
                <div className={cn(
                  "absolute top-8 w-12 h-12 rounded-full bg-orange flex items-center justify-center text-white font-bold text-lg z-10",
                  index % 2 === 0 ? "left-[calc(50%-6px)]" : "right-[calc(50%-6px)]"
                )} aria-hidden="true">
                  {stage.number}
                </div>

                {/* Content card */}
                <div className="relative lg:static p-6 lg:p-8 rounded-card border border-border bg-white shadow-sm hover:border-orange/50 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-orange-light flex items-center justify-center text-orange">
                      <stage.icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-charcoal">{stage.title}</h3>
                        <span className="px-3 py-1 text-sm font-semibold bg-orange/10 text-orange rounded-full">
                          {stage.percentage}
                        </span>
                      </div>
                      <p className="text-text-secondary mb-4">{stage.description}</p>
                      <p className="text-sm text-text-secondary bg-light-bg p-3 rounded-lg">
                        <strong className="text-charcoal">Details:</strong> {stage.details}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Reserve explanation */}
        <div className="mt-16 p-6 lg:p-8 rounded-card border border-orange/20 bg-orange/5">
          <h3 className="text-lg font-bold text-charcoal mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-orange/10 flex items-center justify-center text-orange">
              <Info className="w-4 h-4" />
            </span>
            About the Refundable Reserve
          </h3>
          <div className="space-y-3 text-text-secondary text-sm">
            <p>
              The first 30% payment contains a <strong className="text-charcoal">10% conditional refundable reserve</strong> and a <strong className="text-charcoal">20% earned engineering component</strong> for the defined initial engineering stage.
            </p>
            <p>
              The reserve must be held separately as a potential refund liability until the agreed prototype acceptance conditions are satisfied.
            </p>
            <p>
              If the prototype is accepted, the reserve becomes part of the contracted project payment. It is <strong className="text-charcoal">not an additional charge</strong>.
            </p>
            <p>
              Refund eligibility, remediation, scope, and acceptance criteria are governed by the signed project agreement.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12 animate-fade-in stagger-5">
          <Button variant="outline" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />} asChild>
            <Link href="/project-payment-lifecycle">Understand Our Process</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

// Info icon
function Info({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
