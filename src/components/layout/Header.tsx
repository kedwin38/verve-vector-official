"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Home", href: "/" },
  {
    name: "Services",
    href: "/services",
    items: [
      { name: "Custom Software Engineering", href: "/services/custom-software" },
      { name: "Business & Enterprise Systems", href: "/services/business-systems" },
      { name: "Web & Digital Solutions", href: "/services/web-solutions" },
      { name: "AI & Automation", href: "/services/ai-automation" },
      { name: "Cloud Solutions", href: "/services/cloud-solutions" },
      { name: "Integrations & APIs", href: "/services/integrations" },
    ],
  },
  {
    name: "Industries",
    href: "/industries",
    items: [
      { name: "Retail & Commerce Technology", href: "/industries/retail-commerce", featured: true },
      { name: "Financial & Fintech Technology", href: "/industries/financial-technology" },
      { name: "Healthcare Technology", href: "/industries/healthcare" },
      { name: "Education Technology", href: "/industries/education" },
      { name: "Workforce Technology", href: "/industries/workforce" },
      { name: "Enterprise Technology", href: "/industries/enterprise" },
    ],
  },
  { name: "Portfolio", href: "/portfolio" },
  { name: "About", href: "/about" },
  { name: "Insights", href: "/insights" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [desktopDropdown, setDesktopDropdown] = React.useState<string | null>(null);
  const [mobileDropdown, setMobileDropdown] = React.useState<string | null>(null);

  const handleKeyDown = (e: React.KeyboardEvent, itemName: string) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setDesktopDropdown((prev) => (prev === itemName ? null : itemName));
    } else if (e.key === "Escape") {
      setDesktopDropdown(null);
    }
  };

  const handleMobileKeyDown = (e: React.KeyboardEvent, itemName: string) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setMobileDropdown((prev) => (prev === itemName ? null : itemName));
    } else if (e.key === "Escape") {
      setMobileDropdown(null);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
      <nav className="container" aria-label="Main navigation">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2" aria-label="VerveVector Technologies Home">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-navy">VERVE</span>
              <span className="text-2xl font-black text-orange">VECTOR</span>
            </div>
            <span className="hidden sm:inline-block text-xs font-semibold text-charcoal tracking-widest text-orange border-t-2 border-orange pt-0.5 ml-1">
              INTELLIGENT SYSTEMS ENGINEERING
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:gap-8">
            {navigation.map((item) => {
              const isActive = pathname === item.href || (item.items && pathname.startsWith(item.href + "/"));
              const hasDropdown = item.items && item.items.length > 0;

              if (hasDropdown) {
                return (
                  <div
                    key={item.name}
                    className="relative"
                    onMouseEnter={() => setDesktopDropdown(item.name)}
                    onMouseLeave={() => setDesktopDropdown(null)}
                  >
                    <button
                      type="button"
                      className={cn(
                        "flex items-center gap-1.5 text-sm font-medium transition-colors",
                        isActive ? "text-orange" : "text-charcoal hover:text-orange"
                      )}
                      aria-expanded={desktopDropdown === item.name}
                      aria-haspopup="true"
                      onKeyDown={(e) => handleKeyDown(e, item.name)}
                    >
                      {item.name}
                      <ChevronDown className={cn("w-4 h-4 transition-transform", desktopDropdown === item.name && "rotate-180")} aria-hidden="true" />
                    </button>

                    {desktopDropdown === item.name && (
                      <div className="absolute left-0 top-full mt-2 w-72 lg:w-80 rounded-card bg-white border border-border shadow-lg py-2 animate-slide-down" role="menu">
                        {item.items?.map((subItem) => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            className={cn(
                              "block px-4 py-2.5 text-sm transition-colors",
                              subItem.featured ? "font-semibold text-navy" : "text-charcoal hover:text-orange hover:bg-light-bg"
                            )}
                            role="menuitem"
                            onClick={() => setDesktopDropdown(null)}
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "text-sm font-medium transition-colors",
                    isActive ? "text-orange" : "text-charcoal hover:text-orange"
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex lg:items-center lg:gap-3">
            <Link href="/contact" className="text-sm font-medium text-charcoal hover:text-orange transition-colors">
              Contact
            </Link>
            <Button variant="accent" size="sm" asChild>
              <Link href="/contact">Get a Quote</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-lg text-charcoal hover:bg-light-bg transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div id="mobile-menu" className="lg:hidden py-4 border-t border-border animate-slide-down">
            <div className="flex flex-col gap-4">
              {navigation.map((item) => {
                const isActive = pathname === item.href || (item.items && pathname.startsWith(item.href + "/"));
                const hasDropdown = item.items && item.items.length > 0;

                if (hasDropdown) {
                  const isOpen = mobileDropdown === item.name;
                  return (
                    <div key={item.name} className="border-b border-border pb-4 last:border-0 last:pb-0">
                      <button
                        type="button"
                        className={cn(
                          "flex items-center justify-between w-full text-left text-base font-medium",
                          isActive ? "text-orange" : "text-charcoal"
                        )}
                        onClick={() => setMobileDropdown((prev) => (prev === item.name ? null : item.name))}
                        aria-expanded={isOpen}
                        onKeyDown={(e) => handleMobileKeyDown(e, item.name)}
                      >
                        {item.name}
                        <ChevronDown className={cn("w-5 h-5 transition-transform flex-shrink-0", isOpen && "rotate-180")} aria-hidden="true" />
                      </button>
                      {isOpen && (
                        <div className="mt-3 ml-4 space-y-2 pl-2 border-l-2 border-orange-light animate-slide-down">
                          {item.items?.map((subItem) => (
                            <Link
                              key={subItem.name}
                              href={subItem.href}
                              className={cn(
                                "block py-1.5 text-sm transition-colors",
                                subItem.featured ? "font-semibold text-navy" : "text-charcoal hover:text-orange"
                              )}
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "py-2 text-base font-medium",
                      isActive ? "text-orange" : "text-charcoal hover:text-orange"
                    )}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.name}
                  </Link>
                );
              })}

              {/* Mobile CTA */}
              <div className="flex flex-col gap-3 pt-4 border-t border-border">
                <Link
                  href="/contact"
                  className="text-center py-2 text-base font-medium text-charcoal hover:text-orange"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact
                </Link>
                <Button variant="accent" className="w-full" asChild>
                  <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>Get a Quote</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}