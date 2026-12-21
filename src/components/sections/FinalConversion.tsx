"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui";
import { ArrowRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface FinalConversionProps {
  className?: string;
}

export function FinalConversion({ className }: FinalConversionProps) {
  return (
    <section
      className={cn("section bg-navy text-white relative overflow-hidden", className)}
      aria-labelledby="conversion-heading"
    >
      {/* Background */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23FFFFFF" fill-opacity="0.02"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange/10 rounded-full blur-3xl" />
      </div>

      <div className="container relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/20 text-orange text-sm font-medium mb-6 animate-fade-in">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>Ready to Begin</span>
          </div>

          <h2 id="conversion-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 animate-slide-up">
            Let&apos;s Engineer Something Extraordinary.
          </h2>

          <p className="text-lg text-gray-300 mb-10 animate-slide-up stagger-1">
            Have a project in mind? Let&apos;s discuss how the right technology can transform your operations.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up stagger-2">
            <Button variant="accent" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />} asChild>
              <Link href="/contact">Start a Project</Link>
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10" asChild>
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>

          <p className="mt-8 text-gray-500 text-sm animate-fade-in stagger-3">
            Prefer a direct conversation?
            <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "254184643867"}?text=${encodeURIComponent(process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE || "Hello! I'm interested in your services.")}`}
              className="text-orange hover:underline flex items-center justify-center gap-2 mt-2 inline-flex"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378 3.392 3.392 0 01-.749-.546 2.946 2.946 0 00-.318-.548l-.218-.13a15.496 15.496 0 00-.244-.318 10.32 10.32 0 00-3.272-2.167C3.583 16.128 1.773 15.295 1 13.583a10.28 10.28 0 015.315-8.43 10.567 10.567 0 016.533 2.107c2.177 2.127 2.177 5.576 0 7.725-.527.53-1.134.99-1.72 1.364a8.413 8.413 0 01-2.155 1.154 10.52 10.52 0 01-2.478.446z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}