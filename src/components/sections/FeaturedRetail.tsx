"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui";
import { ShoppingCart, Package, Truck, ClipboardList, Building2, BarChart3, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeaturedRetailProps {
  className?: string;
}

const retailCapabilities = [
  { icon: ShoppingCart, title: "E-commerce Infrastructure", description: "Scalable platforms with catalog, cart, checkout, and multi-vendor support." },
  { icon: Package, title: "POS Solutions", description: "Modern point-of-sale systems for seamless in-store transactions and inventory sync." },
  { icon: Truck, title: "Inventory & Warehouse Management", description: "Real-time stock tracking, multi-location warehousing, and automated reordering." },
  { icon: ClipboardList, title: "Order Management", description: "End-to-end order processing from capture to fulfilment across all channels." },
  { icon: Building2, title: "Multi-Branch Operations", description: "Centralised control for chains and franchises with branch-level autonomy." },
  { icon: BarChart3, title: "Retail Analytics & BI", description: "Sales dashboards, customer insights, and predictive analytics for growth." },
];

export function FeaturedRetail({ className }: FeaturedRetailProps) {
  return (
    <section
      className={cn("section bg-navy text-white relative overflow-hidden", className)}
      aria-labelledby="retail-heading"
    >
      {/* Background pattern */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23FFFFFF" fill-opacity="0.02"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange/10 rounded-full blur-3xl" />
      </div>

      <div className="container relative">
        <header className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/20 text-orange text-sm font-medium mb-6 animate-fade-in">
            Strategic Focus Area
          </span>
          <h2 id="retail-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 animate-slide-up">
            Leading Retail Technology Solutions.
          </h2>
          <p className="text-lg text-gray-300 animate-slide-up stagger-1">
            Powering modern commerce through intelligent retail systems, integrated digital platforms and connected business operations.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {retailCapabilities.map((capability, index) => (
            <article
              key={capability.title}
              className="group relative p-6 lg:p-8 rounded-card border border-white/10 bg-white/5 hover:border-orange/50 hover:bg-white/10 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange/10 rounded-full translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-orange/20 flex items-center justify-center text-orange mb-6 group-hover:bg-orange group-hover:text-white transition-colors duration-300">
                  <capability.icon className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold mb-3">{capability.title}</h3>
                <p className="text-gray-400 leading-relaxed">{capability.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12 animate-fade-in stagger-4">
          <Button variant="accent" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />} asChild>
            <Link href="/industries/retail-commerce">Explore Retail Solutions</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}