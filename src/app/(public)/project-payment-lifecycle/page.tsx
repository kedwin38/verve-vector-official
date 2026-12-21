import { Metadata } from "next";
import { MainLayout } from "@/components/layout";
import { PaymentLifecycle } from "@/components/sections";
import { WhyVerveVector } from "@/components/sections";
import { FinalConversion } from "@/components/sections";

export const metadata: Metadata = {
  title: "Project Payment Lifecycle",
  description: "Transparent, structured, client-focused payment process. Four stages: 30% commencement, 30% prototype acceptance, 30% working product, 10% final handover.",
};

export default function PaymentLifecyclePage() {
  return (
    <MainLayout>
      <section className="bg-navy text-white pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/20 text-orange text-sm font-medium mb-6">
              Commercial Transparency
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              The VerveVector Project Payment Lifecycle
            </h1>
            <p className="text-lg text-gray-300">
              Transparent. Structured. Client-focused.
            </p>
          </div>
        </div>
      </section>

      <PaymentLifecycle />

      <section className="section bg-white">
        <div className="container max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-6 text-center">Additional Commercial Details</h2>
          <div className="prose text-text-secondary space-y-6 mb-12">
            <h3 className="text-xl font-bold text-charcoal">Scope & Change Management</h3>
            <p>All projects begin with a detailed Scope of Work (SoW) agreed upon by both parties. The SoW defines deliverables, acceptance criteria, timelines, and the payment schedule.</p>
            <p>Changes to scope are managed through a formal Change Request process:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Change Request submitted with impact analysis (timeline, cost, risk)</li>
              <li>Client reviews and approves/rejects the Change Request</li>
              <li>Approved changes are documented and added to the project plan</li>
              <li>Additional costs (if any) are invoiced per the payment schedule</li>
            </ul>

            <h3 className="text-xl font-bold text-charcoal">Acceptance Criteria</h3>
            <p>Each payment stage has defined acceptance criteria documented in the SoW:</p>
            <ul className="list-disc list-inside space-y-2">
              <li><strong>Stage 1 (Commencement):</strong> Project charter signed, environment provisioned, team onboarded</li>
              <li><strong>Stage 2 (Prototype):</strong> Functional prototype demonstrating core workflows, UI/UX approved, architecture validated</li>
              <li><strong>Stage 3 (Working Product):</strong> All features implemented, integration testing passed, UAT completed, staging deployment</li>
              <li><strong>Stage 4 (Final Handover):</strong> Production deployment, documentation delivered, knowledge transfer completed, support period active</li>
            </ul>

            <h3 className="text-xl font-bold text-charcoal">Remediation Period</h3>
            <p>If a deliverable does not meet acceptance criteria, a remediation period of 10 business days is provided for corrections. This period may be extended by mutual agreement for complex issues.</p>
            <p>During remediation, the payment for that stage is held. Upon successful remediation and acceptance, payment is released per the schedule.</p>

            <h3 className="text-xl font-bold text-charcoal">Refundable Reserve Details</h3>
            <p>The 10% conditional refundable reserve (included in the initial 30%) is held as a separate liability until prototype acceptance.</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Held in a designated account, not commingled with operating funds</li>
              <li>Released to become part of the contracted project payment upon prototype acceptance</li>
              <li>Refundable only if prototype is not accepted AND remediation fails to resolve acceptance criteria gaps</li>
              <li>Refund eligibility, process, and timeline governed by the signed project agreement</li>
              <li>Not an additional charge — it is part of the total project fee</li>
            </ul>

            <h3 className="text-xl font-bold text-charcoal">Support & Warranty</h3>
            <p>All projects include a 90-day warranty period from Final Handover covering:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Bug fixes for issues related to delivered scope</li>
              <li>Performance optimisation for identified bottlenecks</li>
              <li>Minor adjustments for usability improvements</li>
              <li>Security patches for dependencies</li>
            </ul>
            <p>Extended support and maintenance packages are available separately.</p>
          </div>
        </div>
      </section>

      <WhyVerveVector />

      <FinalConversion />
    </MainLayout>
  );
}