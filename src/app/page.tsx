import { MainLayout } from "@/components/layout";
import {
  Hero,
  ConfidenceIndicators,
  CoreServices,
  IndustryExpertise,
  FeaturedRetail,
  WhyVerveVector,
  PaymentLifecycle,
  FinalConversion,
} from "@/components/sections";

export default function Home() {
  return (
    <MainLayout>
      <Hero />
      <ConfidenceIndicators />
      <CoreServices />
      <IndustryExpertise />
      <FeaturedRetail />
      <WhyVerveVector />
      <PaymentLifecycle />
      <FinalConversion />
    </MainLayout>
  );
}