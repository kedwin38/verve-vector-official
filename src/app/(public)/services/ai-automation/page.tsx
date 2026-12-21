import { Metadata } from "next";
import { MainLayout } from "@/components/layout";
import { Button } from "@/components/ui";
import { ArrowRight, Brain, CheckCircle2, Zap, BarChart3, Shield } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "AI & Automation",
  description: "Intelligent automation, machine learning solutions, and AI-powered business applications that drive efficiency and insights.",
};

const capabilities = [
  { icon: Brain, title: "Machine Learning Models", desc: "Custom ML models for classification, prediction, recommendation, and anomaly detection." },
  { icon: Zap, title: "Intelligent Process Automation", desc: "RPA combined with AI for document processing, data extraction, and decision automation." },
  { icon: BarChart3, title: "Predictive Analytics", desc: "Forecasting, demand planning, churn prediction, and business intelligence powered by ML." },
  { icon: Shield, title: "AI Security & Compliance", desc: "Model governance, bias detection, explainable AI, and regulatory compliance frameworks." },
  { icon: CheckCircle2, title: "Natural Language Processing", desc: "Chatbots, sentiment analysis, document classification, and language understanding." },
  { icon: Brain, title: "Computer Vision", desc: "Image recognition, object detection, quality inspection, and visual analytics." },
];

export default function AIAutomationPage() {
  return (
    <MainLayout>
      <section className="bg-navy text-white pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/20 text-orange text-sm font-medium mb-6">Service</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">AI & Automation</h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">Intelligent automation, machine learning solutions, and AI-powered business applications that drive efficiency and insights.</p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6">The Business Problem</h2>
          <div className="prose text-text-secondary space-y-4">
            <p>Organisations have vast amounts of data but struggle to extract actionable insights. Manual processes consume valuable human time on repetitive tasks.</p>
            <p>Off-the-shelf AI tools often don't fit specific business contexts. Data quality issues, lack of ML expertise, and unclear ROI prevent adoption.</p>
            <p>Competitors leveraging AI gain efficiency and insights that create widening competitive gaps.</p>
          </div>
        </div>
      </section>

      <section className="section bg-light-bg">
        <div className="container max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6">Our Solution</h2>
          <div className="prose text-text-secondary space-y-4 mb-8">
            <p>We deliver practical AI solutions — not hype. We identify high-impact use cases, prepare your data, build and deploy models, and integrate them into your workflows.</p>
            <p>Our approach: start with a clear business problem, prove value with a pilot, then scale. We focus on measurable ROI, not technology for technology's sake.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
            {capabilities.map((capability) => (
              <div key={capability.title} className="p-6 rounded-card border border-border bg-white hover:border-orange/50 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-orange-light flex items-center justify-center text-orange mb-4">
                  <capability.icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-charcoal mb-2">{capability.title}</h3>
                <p className="text-text-secondary">{capability.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-navy text-white">
        <div className="container text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Unlock Intelligence in Your Operations</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">Let's discuss how AI and automation can create measurable value for your business.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="accent" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />} asChild>
              <Link href="/contact">Start a Project</Link>
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10" asChild>
              <Link href="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}