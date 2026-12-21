import { Metadata } from "next";
import { MainLayout } from "@/components/layout";
import { IndustryExpertise } from "@/components/sections";
import { FeaturedRetail } from "@/components/sections";
import { WhyVerveVector } from "@/components/sections";
import { FinalConversion } from "@/components/sections";

export const metadata: Metadata = {
  title: "Industries",
  description: "VerveVector's industry expertise across retail, finance, healthcare, education, workforce, and enterprise technology.",
};

export default function IndustriesPage() {
  return (
    <MainLayout>
      <section className="bg-navy text-white pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/20 text-orange text-sm font-medium mb-6">
              Where We Operate
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Industry Expertise
            </h1>
            <p className="text-lg text-gray-300">
              Deep domain knowledge across six key sectors. We understand the unique challenges and opportunities in each.
            </p>
          </div>
        </div>
      </section>
      <IndustryExpertise />
      <FeaturedRetail />
      <WhyVerveVector />
      <FinalConversion />
    </MainLayout>
  );
}