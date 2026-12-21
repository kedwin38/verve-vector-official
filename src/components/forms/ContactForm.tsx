"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui";
import { Input } from "@/components/ui";
import { Textarea } from "@/components/ui";
import { Select } from "@/components/ui";
import { Alert, AlertDescription } from "@/components/ui/Alert";
import { CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { enquirySchema, EnquiryInput } from "@/lib/validations";
import { cn } from "@/lib/utils";

interface ContactFormProps {
  initialData?: Partial<EnquiryInput>;
  onSuccess?: (referenceNumber: string) => void;
  className?: string;
}

const serviceOptions = [
  { value: "", label: "Select a service" },
  { value: "custom-software", label: "Custom Software Engineering" },
  { value: "business-systems", label: "Business & Enterprise Systems" },
  { value: "web-solutions", label: "Web & Digital Solutions" },
  { value: "ai-automation", label: "AI & Automation" },
  { value: "cloud-solutions", label: "Cloud Solutions" },
  { value: "integrations", label: "Integrations & APIs" },
];

const industryOptions = [
  { value: "", label: "Select an industry" },
  { value: "retail-commerce", label: "Retail & Commerce Technology" },
  { value: "financial-technology", label: "Financial & Fintech Technology" },
  { value: "healthcare", label: "Healthcare Technology" },
  { value: "education", label: "Education Technology" },
  { value: "workforce", label: "Workforce Technology" },
  { value: "enterprise", label: "Enterprise Technology" },
];

const budgetOptions = [
  { value: "", label: "Select budget range" },
  { value: "under-25k", label: "Under $25,000" },
  { value: "25k-50k", label: "$25,000 - $50,000" },
  { value: "50k-100k", label: "$50,000 - $100,000" },
  { value: "100k-250k", label: "$100,000 - $250,000" },
  { value: "250k-500k", label: "$250,000 - $500,000" },
  { value: "500k-plus", label: "$500,000+" },
  { value: "discuss", label: "Prefer to discuss" },
];

export function ContactForm({ initialData, onSuccess, className }: ContactFormProps) {
  const [submitStatus, setSubmitStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = React.useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      organisation: "",
      service: "",
      industry: "",
      budgetRange: "",
      description: "",
      honeypot: "",
      ...initialData,
    },
  });

  const onSubmit = async (data: EnquiryInput) => {
    // Honeypot check
    if (data.honeypot) {
      setSubmitStatus("success"); // Fake success for bots
      return;
    }

    setSubmitStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to submit enquiry");
      }

      setSubmitStatus("success");
      reset();
      onSuccess?.(result.referenceNumber);
    } catch (error) {
      setSubmitStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  };

  if (submitStatus === "success") {
    return (
      <div className={cn("animate-fade-in", className)} role="alert">
        <Alert className="border-success bg-success/10">
          <CheckCircle2 className="w-5 h-5 text-success" aria-hidden="true" />
          <AlertDescription className="text-success">
            <div className="space-y-3">
              <p className="font-semibold">Enquiry Submitted Successfully</p>
              <p>Thank you for reaching out. We&apos;ve received your enquiry and our team will review it shortly.</p>
              <p>Your reference number: <strong className="text-navy">{initialData?.fullName ? "VV-" + Date.now().toString(36).toUpperCase() : "Check your email"}</strong></p>
              <p className="text-sm">We&apos;ll contact you at the email address provided. You can also reach us directly on WhatsApp.</p>
            </div>
          </AlertDescription>
        </Alert>
        <Button variant="ghost" onClick={() => setSubmitStatus("idle")} className="mt-4">
          Submit Another Enquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={cn("space-y-6", className)} noValidate>
      {/* Honeypot field */}
      <input type="text" name="honeypot" tabIndex={-1} autoComplete="off" style={{ display: "none" }} aria-hidden="true" {...register("honeypot")} />

      {submitStatus === "error" && (
        <Alert className="border-error bg-error/10">
          <XCircle className="w-5 h-5 text-error" aria-hidden="true" />
          <AlertDescription className="text-error">{errorMessage}</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Input
          label="Full Name"
          placeholder="John Doe"
          error={errors.fullName?.message}
          {...register("fullName")}
          required
        />
        <Input
          label="Email Address"
          type="email"
          placeholder="john@company.com"
          error={errors.email?.message}
          {...register("email")}
          required
        />
        <Input
          label="Phone Number"
          type="tel"
          placeholder="+254 7XX XXX XXX"
          error={errors.phone?.message}
          {...register("phone")}
        />
        <Input
          label="Organisation (Optional)"
          placeholder="Company Name"
          error={errors.organisation?.message}
          {...register("organisation")}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Select
          label="Service of Interest"
          placeholder="Select a service"
          options={serviceOptions}
          error={errors.service?.message}
          {...register("service")}
        />
        <Select
          label="Industry"
          placeholder="Select an industry"
          options={industryOptions}
          error={errors.industry?.message}
          {...register("industry")}
        />
      </div>

      <Select
        label="Budget Range"
        placeholder="Select budget range"
        options={budgetOptions}
        error={errors.budgetRange?.message}
        {...register("budgetRange")}
      />

      <Textarea
        label="Project Description"
        placeholder="Describe your project, goals, timeline, and any specific requirements..."
        rows={5}
        error={errors.description?.message}
        {...register("description")}
        required
      />

      <Button
        type="submit"
        variant="accent"
        size="lg"
        className="w-full sm:w-auto"
        isLoading={submitStatus === "submitting"}
        leftIcon={submitStatus === "submitting" ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
      >
        {submitStatus === "submitting" ? "Submitting..." : "Submit Enquiry"}
      </Button>

      <p className="text-sm text-text-secondary text-center">
        By submitting this form, you agree to our <a href="/privacy-policy" className="text-orange hover:underline">Privacy Policy</a> and <a href="/terms-of-service" className="text-orange hover:underline">Terms of Service</a>.
      </p>
    </form>
  );
}