"use client";

import Link from "next/link";
import { Phone, Mail, Globe, MapPin, MessageCircle } from "lucide-react";

const footerLinks = {
  services: [
    { name: "Custom Software Engineering", href: "/services/custom-software" },
    { name: "Business & Enterprise Systems", href: "/services/business-systems" },
    { name: "Web & Digital Solutions", href: "/services/web-solutions" },
    { name: "AI & Automation", href: "/services/ai-automation" },
    { name: "Cloud Solutions", href: "/services/cloud-solutions" },
    { name: "Integrations & APIs", href: "/services/integrations" },
  ],
  industries: [
    { name: "Retail & Commerce Technology", href: "/industries/retail-commerce" },
    { name: "Financial & Fintech Technology", href: "/industries/financial-technology" },
    { name: "Healthcare Technology", href: "/industries/healthcare" },
    { name: "Education Technology", href: "/industries/education" },
    { name: "Workforce Technology", href: "/industries/workforce" },
    { name: "Enterprise Technology", href: "/industries/enterprise" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Insights", href: "/insights" },
    { name: "Contact", href: "/contact" },
    { name: "Project Payment Lifecycle", href: "/project-payment-lifecycle" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms of Service", href: "/terms-of-service" },
  ],
};

const socialLinks = [
  { name: "LinkedIn", href: "https://linkedin.com/company/vervevector", icon: "in" },
  { name: "Twitter", href: "https://twitter.com/vervevector", icon: "tw" },
  { name: "GitHub", href: "https://github.com/vervevector", icon: "gh" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white" role="contentinfo">
      <div className="container py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6" aria-label="VerveVector Technologies Home">
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black text-white">VERVE</span>
                <span className="text-2xl font-black text-orange">VECTOR</span>
              </div>
              <span className="hidden sm:inline-block text-xs font-semibold text-white tracking-widest text-orange border-t-2 border-orange pt-0.5 ml-1">
                INTELLIGENT SYSTEMS ENGINEERING
              </span>
            </Link>
            <p className="text-gray-300 text-base leading-relaxed mb-6 max-w-xs">
              We engineer intelligent software, enterprise systems and digital solutions that transform how businesses operate.
            </p>
            <div className="flex flex-wrap gap-4 text-gray-300 text-sm">
              <a href={`tel:${process.env.NEXT_PUBLIC_COMPANY_PHONE || "+254184643867"}`} className="flex items-center gap-2 hover:text-orange transition-colors">
                <Phone className="w-5 h-5" aria-hidden="true" />
                <span>+254 184 643 867</span>
              </a>
              <a href={`mailto:${process.env.NEXT_PUBLIC_COMPANY_EMAIL || "info@vervevector.digital"}`} className="flex items-center gap-2 hover:text-orange transition-colors">
                <Mail className="w-5 h-5" aria-hidden="true" />
                <span>info@vervevector.digital</span>
              </a>
              <a href={process.env.NEXT_PUBLIC_COMPANY_WEBSITE || "https://vervevector.digital"} className="flex items-center gap-2 hover:text-orange transition-colors">
                <Globe className="w-5 h-5" aria-hidden="true" />
                <span>vervevector.digital</span>
              </a>
            </div>
          </div>

          {/* Services */}
          <nav aria-label="Services">
            <h3 className="font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-gray-300 hover:text-orange transition-colors text-sm">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Industries */}
          <nav aria-label="Industries">
            <h3 className="font-semibold text-lg mb-4">Industries</h3>
            <ul className="space-y-3">
              {footerLinks.industries.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-gray-300 hover:text-orange transition-colors text-sm">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company">
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-gray-300 hover:text-orange transition-colors text-sm">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal & Social */}
          <div>
            <nav aria-label="Legal">
              <h3 className="font-semibold text-lg mb-4">Legal</h3>
              <ul className="space-y-3 mb-8">
                {footerLinks.legal.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="text-gray-300 hover:text-orange transition-colors text-sm">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h3 className="font-semibold text-lg mb-4">Connect</h3>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 rounded-lg bg-navy-light flex items-center justify-center text-gray-300 hover:text-orange hover:bg-white/10 transition-colors"
                    aria-label={social.name}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {social.icon === "in" && (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    )}
                    {social.icon === "tw" && (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                      </svg>
                    )}
                    {social.icon === "gh" && (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                      </svg>
                    )}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-navy-light">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} VerveVector Technologies. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm">
              Intelligent Systems Engineering
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}