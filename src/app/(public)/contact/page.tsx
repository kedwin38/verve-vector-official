import { Metadata } from "next";
import { MainLayout } from "@/components/layout";
import { ContactForm } from "@/components/forms";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with VerveVector Technologies. Start a project, request a quote, or ask a question — our team is ready to help.",
};

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    value: "+254 184 643 867",
    href: "tel:+254184643867",
    description: "Mon–Fri, 8:00–17:00 EAT",
  },
  {
    icon: Mail,
    title: "Email",
    value: "info@vervevector.digital",
    href: "mailto:info@vervevector.digital",
    description: "We respond within 24 hours",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "Chat with us",
    href: "https://wa.me/254184643867?text=Hello!%20I'm%20interested%20in%20your%20services.",
    description: "Quick questions & updates",
    external: true,
  },
];

export default function ContactPage() {
  return (
    <MainLayout>
      <section className="bg-navy text-white pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/20 text-orange text-sm font-medium mb-6">
              Get in Touch
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Let's Start a Conversation
            </h1>
            <p className="text-lg text-gray-300">
              Have a project in mind? Need a quote? Just want to ask a question? We're here to help.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="p-6 rounded-card border border-border bg-light-bg">
                <h2 className="text-xl font-bold text-charcoal mb-6">Contact Information</h2>
                <div className="space-y-6">
                  {contactInfo.map((item) => (
                    <div key={item.title} className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-orange/10 flex items-center justify-center text-orange">
                        <item.icon className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-charcoal mb-1">{item.title}</h3>
                        <a
                          href={item.href}
                          className="text-text-secondary hover:text-orange transition-colors"
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noopener noreferrer" : undefined}
                        >
                          {item.value}
                        </a>
                        <p className="text-sm text-text-secondary mt-0.5">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-card border border-border bg-light-bg">
                <h2 className="text-xl font-bold text-charcoal mb-6">Office Hours</h2>
                <div className="space-y-3 text-text-secondary">
                  <div className="flex justify-between">
                    <span>Monday – Friday</span>
                    <span className="font-medium text-charcoal">8:00 AM – 5:00 PM (EAT)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span className="font-medium text-charcoal">Closed</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="font-medium text-charcoal">Closed</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-border">
                    <span>Timezone</span>
                    <span className="font-medium text-charcoal">East Africa Time (UTC+3)</span>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-card border border-border bg-light-bg">
                <h2 className="text-xl font-bold text-charcoal mb-6">Response Times</h2>
                <div className="space-y-3 text-text-secondary">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-orange" aria-hidden="true" />
                    <span>Enquiry acknowledgment: Within 2 hours (business hours)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-orange" aria-hidden="true" />
                    <span>Initial response: Within 24 hours</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-orange" aria-hidden="true" />
                    <span>Quote/Proposal: 3–5 business days</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="p-6 lg:p-8 rounded-card border border-border bg-white">
                <h2 className="text-2xl font-bold text-charcoal mb-2">Send Us a Message</h2>
                <p className="text-text-secondary mb-8">
                  Fill out the form below and we'll get back to you as soon as possible. All fields marked with * are required.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-light-bg">
        <div className="container text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-4">Prefer a Direct Conversation?</h2>
          <p className="text-text-secondary mb-8 max-w-2xl mx-auto">
            Skip the form and chat with us directly on WhatsApp. We're responsive and ready to discuss your project.
          </p>
          <a
            href="https://wa.me/254184643867?text=Hello!%20I'm%20interested%20in%20your%20services."
            className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white font-semibold rounded-button hover:bg-green-700 transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </MainLayout>
  );
}