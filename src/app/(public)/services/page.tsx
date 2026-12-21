import { Metadata } from "next";
import { MainLayout } from "@/components/layout";
import { Hero } from "@/components/sections";
import { CoreServices } from "@/components/sections";
import { WhyVerveVector } from "@/components/sections";
import { FinalConversion } from "@/components/sections";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore VerveVector's software engineering services: custom software, cloud & AI solutions, business systems, and web solutions.",
};

const servicesHero = {
  headline: "Our Engineering Services",
  description: "Four principal service categories covering the full spectrum of software engineering and systems development.",
};

export default function ServicesPage() {
  return (
    <MainLayout>
      <section className="bg-navy text-white pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/20 text-orange text-sm font-medium mb-6">
              What We Do
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              {servicesHero.headline}
            </h1>
            <p className="text-lg text-gray-300">
              {servicesHero.description}
            </p>
          </div>
        </div>
      </section>
      <CoreServices />
      <WhyVerveVector />
      <FinalConversion />
    </MainLayout>
  );
}