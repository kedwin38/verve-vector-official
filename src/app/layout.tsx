import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "VerveVector Technologies | Intelligent Systems Engineering",
    template: "%s | VerveVector Technologies",
  },
  description: "We engineer intelligent software, enterprise systems and digital solutions that transform how businesses operate. Custom software, cloud & AI solutions, business systems, and web solutions.",
  keywords: [
    "software development",
    "custom software",
    "enterprise systems",
    "retail technology",
    "e-commerce development",
    "POS systems",
    "inventory management",
    "HR systems",
    "payroll systems",
    "business automation",
    "AI solutions",
    "cloud solutions",
    "Kenya",
  ],
  authors: [{ name: "VerveVector Technologies" }],
  creator: "VerveVector Technologies",
  publisher: "VerveVector Technologies",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: "https://vervevector.digital",
    siteName: "VerveVector Technologies",
    title: "VerveVector Technologies | Intelligent Systems Engineering",
    description: "We engineer intelligent software, enterprise systems and digital solutions that transform how businesses operate.",
    images: [
      {
        url: "/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "VerveVector Technologies - Intelligent Systems Engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VerveVector Technologies | Intelligent Systems Engineering",
    description: "We engineer intelligent software, enterprise systems and digital solutions that transform how businesses operate.",
    images: ["/images/og-default.jpg"],
    creator: "@vervevector",
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#071426" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col bg-white text-charcoal">
        {children}
      </body>
    </html>
  );
}