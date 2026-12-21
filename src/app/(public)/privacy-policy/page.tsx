import { Metadata } from "next";
import { MainLayout } from "@/components/layout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "VerveVector Technologies Privacy Policy — how we collect, use, and protect your personal information.",
};

const lastUpdated = "December 19, 2026";

export default function PrivacyPolicyPage() {
  return (
    <MainLayout>
      <section className="bg-navy text-white pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/20 text-orange text-sm font-medium mb-6">
              Legal
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Privacy Policy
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
              VerveVector Technologies ("we", "us", "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website https://vervevector.digital (the "Site") or engage with our services.
            </p>

            <h2 className="text-2xl font-bold text-charcoal">1. Information We Collect</h2>
            <h3 className="text-xl font-semibold text-charcoal">Personal Data</h3>
            <p>We collect personal information that you voluntarily provide when you:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Submit an enquiry or contact form</li>
              <li>Request a quote or proposal</li>
              <li>Sign up for our newsletter</li>
              <li>Communicate with us via email, phone, or WhatsApp</li>
            </ul>
            <p>This may include: name, email address, phone number, organisation name, project details, budget range, and any other information you choose to provide.</p>

            <h3 className="text-xl font-semibold text-charcoal">Automatically Collected Data</h3>
            <p>When you visit our Site, we may automatically collect:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>IP address and browser type</li>
              <li>Operating system and device information</li>
              <li>Pages visited, time spent, and navigation patterns</li>
              <li>Referring website</li>
            </ul>
            <p>We use cookies and similar technologies for this purpose. See our Cookie Policy section below.</p>

            <h2 className="text-2xl font-bold text-charcoal">2. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Respond to your enquiries and provide requested information</li>
              <li>Prepare and deliver quotes, proposals, and project communications</li>
              <li>Improve our website, services, and user experience</li>
              <li>Send marketing communications (with your consent)</li>
              <li>Comply with legal obligations</li>
              <li>Protect against fraud and enhance security</li>
            </ul>

            <h2 className="text-2xl font-bold text-charcoal">3. Legal Basis for Processing (GDPR)</h2>
            <p>For visitors from the European Economic Area, we process personal data under the following legal bases:</p>
            <ul className="list-disc list-inside space-y-2">
              <li><strong>Contractual necessity:</strong> To fulfill enquiries and service requests</li>
              <li><strong>Legitimate interest:</strong> To improve our services and website</li>
              <li><strong>Consent:</strong> For marketing communications and non-essential cookies</li>
              <li><strong>Legal obligation:</strong> For compliance with applicable laws</li>
            </ul>

            <h2 className="text-2xl font-bold text-charcoal">4. Data Sharing and Disclosure</h2>
            <p>We do not sell your personal information. We may share your data with:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Service providers who assist with our operations (hosting, email, analytics)</li>
              <li>Professional advisors (legal, accounting) when necessary</li>
              <li>Authorities when required by law or to protect our rights</li>
              <li>Potential buyers in case of merger/acquisition (with notice)</li>
            </ul>
            <p>All third-party processors are bound by contractual obligations to protect your data.</p>

            <h2 className="text-2xl font-bold text-charcoal">5. Data Retention</h2>
            <p>We retain personal data only as long as necessary:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Enquiry data: 2 years from last contact</li>
              <li>Client project data: Duration of contract plus 6 years</li>
              <li>Marketing data: Until you unsubscribe</li>
              <li>Website analytics: 26 months (Google Analytics default)</li>
            </ul>

            <h2 className="text-2xl font-bold text-charcoal">6. Your Rights</h2>
            <p>Depending on your jurisdiction, you may have the right to:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Access your personal data</li>
              <li>Rectify inaccurate data</li>
              <li>Erase your data ("right to be forgotten")</li>
              <li>Restrict or object to processing</li>
              <li>Data portability</li>
              <li>Withdraw consent (where processing is based on consent)</li>
              <li>Lodge a complaint with a supervisory authority</li>
            </ul>
            <p>To exercise these rights, contact us at info@vervevector.digital.</p>

            <h2 className="text-2xl font-bold text-charcoal">7. Cookies and Tracking Technologies</h2>
            <p>Our Site uses:</p>
            <ul className="list-disc list-inside space-y-2">
              <li><strong>Essential cookies:</strong> Required for site functionality</li>
              <li><strong>Analytics cookies:</strong> Google Analytics (anonymised IP)</li>
              <li><strong>Preference cookies:</strong> Remember your settings</li>
            </ul>
            <p>You can manage cookie preferences through your browser settings. Disabling essential cookies may affect site functionality.</p>

            <h2 className="text-2xl font-bold text-charcoal">8. International Data Transfers</h2>
            <p>Our operations are based in Kenya. If you access our Site from outside Kenya, your data may be transferred to and processed in Kenya. We ensure appropriate safeguards for international transfers.</p>

            <h2 className="text-2xl font-bold text-charcoal">9. Security</h2>
            <p>We implement appropriate technical and organisational measures to protect personal data against unauthorised access, alteration, disclosure, or destruction. However, no internet transmission is 100% secure.</p>

            <h2 className="text-2xl font-bold text-charcoal">10. Children's Privacy</h2>
            <p>Our Site is not directed to children under 16. We do not knowingly collect personal data from children. If you believe we have collected data from a child, please contact us immediately.</p>

            <h2 className="text-2xl font-bold text-charcoal">11. Changes to This Policy</h2>
            <p>We may update this Privacy Policy periodically. Changes will be posted on this page with an updated "Last updated" date. Material changes will be communicated via email or prominent notice on the Site.</p>

            <h2 className="text-2xl font-bold text-charcoal">12. Contact Us</h2>
            <p>For questions about this Privacy Policy or our data practices, contact:</p>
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