import { Metadata } from "next";
import { MainLayout } from "@/components/layout";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "VerveVector Technologies Terms of Service — governing the use of our website and services.",
};

const lastUpdated = "December 19, 2026";

export default function TermsOfServicePage() {
  return (
    <MainLayout>
      <section className="bg-navy text-white pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/20 text-orange text-sm font-medium mb-6">
              Legal
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Terms of Service
            </h1>
            <p className="text-lg text-gray-300">
              Last updated: {lastUpdated}
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container max-w-4xl">
          <div className="prose text-text-secondary space-y-8">
            <p className="text-charcoal font-semibold">
              These Terms of Service ("Terms") govern your access to and use of the website https://vervevector.digital (the "Site") and the services provided by VerveVector Technologies ("we", "us", "our"). By accessing the Site or engaging our services, you agree to be bound by these Terms.
            </p>

            <h2 className="text-2xl font-bold text-charcoal">1. Services Description</h2>
            <p>VerveVector Technologies provides software engineering, systems development, and technology consulting services including but not limited to: custom software development, enterprise systems, web applications, cloud solutions, AI/ML implementations, and digital transformation consulting.</p>
            <p>Specific services are defined in individual Statements of Work (SoW), proposals, or service agreements ("Service Agreements") between VerveVector and the client ("Client").</p>

            <h2 className="text-2xl font-bold text-charcoal">2. Engagement Terms</h2>
            <p>Each engagement is governed by a Service Agreement that specifies:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Scope of Work and deliverables</li>
              <li>Timeline and milestones</li>
              <li>Payment schedule (per our Project Payment Lifecycle)</li>
              <li>Acceptance criteria</li>
              <li>Change request process</li>
              <li>Intellectual property rights</li>
              <li>Confidentiality obligations</li>
              <li>Warranty and support terms</li>
              <li>Termination provisions</li>
            </ul>
            <p>In case of conflict between these Terms and a Service Agreement, the Service Agreement prevails.</p>

            <h2 className="text-2xl font-bold text-charcoal">3. Payment Terms</h2>
            <p>Our standard payment structure follows the VerveVector Project Payment Lifecycle:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>30% on Project Commencement (includes 10% refundable reserve)</li>
              <li>30% on Prototype Acceptance</li>
              <li>30% on Working Product Delivery</li>
              <li>10% on Final Handover</li>
            </ul>
            <p>Alternative payment terms may be agreed in writing. Late payments may incur interest at 1.5% per month. We reserve the right to suspend work for overdue payments.</p>

            <h2 className="text-2xl font-bold text-charcoal">4. Intellectual Property</h2>
            <p><strong>Client Ownership:</strong> Upon full payment, Client owns all deliverables, source code, documentation, and work product created specifically for the Client under the Service Agreement ("Work Product").</p>
            <p><strong>VerveVector Retained Rights:</strong> VerveVector retains ownership of:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Pre-existing frameworks, libraries, tools, and methodologies</li>
              <li>General knowledge, skills, and experience gained during the engagement</li>
              <li>Generic components not specific to Client's business</li>
            </ul>
            <p><strong>License:</strong> VerveVector grants Client a perpetual, worldwide, non-exclusive, royalty-free license to use any VerveVector background technology incorporated into the Work Product.</p>

            <h2 className="text-2xl font-bold text-charcoal">5. Confidentiality</h2>
            <p>Both parties agree to protect Confidential Information (non-public information disclosed in connection with the engagement) for a period of 3 years from disclosure. This includes:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Technical architecture and source code</li>
              <li>Business processes and requirements</li>
              <li>Financial terms and pricing</li>
              <li>Trade secrets and proprietary methodologies</li>
            </ul>
            <p>Exceptions apply for information that is publicly known, independently developed, or required by law.</p>

            <h2 className="text-2xl font-bold text-charcoal">6. Warranties and Disclaimers</h2>
            <p>VerveVector warrants that:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Services will be performed in a professional and workmanlike manner</li>
              <li>Work Product will materially conform to agreed specifications</li>
              <li>Work Product will not infringe third-party IP rights (to our knowledge)</li>
            </ul>
            <p><strong>Disclaimer:</strong> EXCEPT AS EXPRESSLY STATED, SERVICES ARE PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT. WE DO NOT WARRANT UNINTERRUPTED OR ERROR-FREE OPERATION.</p>

            <h2 className="text-2xl font-bold text-charcoal">7. Limitation of Liability</h2>
            <p>TO THE MAXIMUM EXTENT PERMITTED BY LAW:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>VERVEVECTOR'S TOTAL LIABILITY SHALL NOT EXCEED THE TOTAL FEES PAID BY CLIENT UNDER THE APPLICABLE SERVICE AGREEMENT</li>
              <li>NEITHER PARTY SHALL BE LIABLE FOR INDIRECT, INCIDENTAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES</li>
              <li>THIS LIMITATION APPLIES REGARDLESS OF LEGAL THEORY (CONTRACT, TORT, NEGLIGENCE, ETC.)</li>
            </ul>

            <h2 className="text-2xl font-bold text-charcoal">8. Indemnification</h2>
            <p>Client shall indemnify VerveVector against claims arising from:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Client's content, data, or materials provided for the project</li>
              <li>Client's breach of the Service Agreement</li>
              <li>Third-party claims related to Client's business operations</li>
            </ul>
            <p>VerveVector shall indemnify Client against third-party IP infringement claims arising from Work Product.</p>

            <h2 className="text-2xl font-bold text-charcoal">9. Termination</h2>
            <p>Either party may terminate with 30 days' written notice for material breach (with 15-day cure period). VerveVector may terminate immediately for non-payment.</p>
            <p>Upon termination: Client pays for work completed; VerveVector delivers all Work Product; both parties return/destroy Confidential Information.</p>

            <h2 className="text-2xl font-bold text-charcoal">10. Force Majeure</h2>
            <p>Neither party is liable for delays due to events beyond reasonable control (natural disasters, war, strikes, government actions, pandemics, etc.).</p>

            <h2 className="text-2xl font-bold text-charcoal">11. Governing Law and Dispute Resolution</h2>
            <p>These Terms are governed by the laws of Kenya. Disputes shall be resolved through:</p>
            <ol className="list-decimal list-inside space-y-2">
              <li>Good-faith negotiation between senior representatives</li>
              <li>Mediation in Nairobi under KIArb rules</li>
              <li>Binding arbitration in Nairobi, English language</li>
            </ol>

            <h2 className="text-2xl font-bold text-charcoal">12. Website Use</h2>
            <p>You agree not to: scrape, hack, overload, or misuse the Site; violate applicable laws; or infringe intellectual property.</p>

            <h2 className="text-2xl font-bold text-charcoal">13. Changes to Terms</h2>
            <p>We may update these Terms. Material changes will be communicated via email or prominent Site notice. Continued use constitutes acceptance.</p>

            <h2 className="text-2xl font-bold text-charcoal">14. General</h2>
            <p>Entire agreement; severability; no waiver; assignment with consent; notices in writing.</p>

            <h2 className="text-2xl font-bold text-charcoal">15. Contact</h2>
            <address className="not-italic space-y-1">
              <p>VerveVector Technologies</p>
              <p>Email: info@vervevector.digital</p>
              <p>Phone: +254 184 643 867</p>
              <p>Website: https://vervevector.digital</p>
            </address>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}