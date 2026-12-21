"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Code, Cloud, Building, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  icon: "code" | "cloud" | "building" | "globe";
  className?: string;
  delay?: number;
}

const icons = {
  code: Code,
  cloud: Cloud,
  building: Building,
  globe: Globe,
};

export function ServiceCard({ title, description, href, icon, className, delay = 0 }: ServiceCardProps) {
  const Icon = icons[icon];

  return (
    <article
      className={cn(
        "group relative p-6 lg:p-8 rounded-card border border-border bg-white hover:border-orange/50 hover:shadow-lg transition-all duration-300 animate-slide-up",
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-orange/5 rounded-full translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
      <div className="relative z-10">
        <div className="w-14 h-14 rounded-xl bg-orange-light flex items-center justify-center text-orange mb-6 group-hover:bg-orange group-hover:text-white transition-colors duration-300">
          <Icon className="w-7 h-7" aria-hidden="true" />
        </div>
        <h3 className="text-xl font-bold text-charcoal mb-3">{title}</h3>
        <p className="text-text-secondary leading-relaxed mb-6">{description}</p>
        <Link
          href={href}
          className="inline-flex items-center gap-2 text-sm font-semibold text-orange hover:gap-3 transition-all duration-200"
          aria-label={`Learn more about ${title}`}
        >
          Explore
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}