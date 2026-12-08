import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";

import { siteConfig } from "@/lib/config";
import Providers from "@/app/providers";
import Header from "@/components/layout/Header";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Footer from "@/components/layout/Footer";
import ContactFloat from "@/components/layout/WhatsAppFloat";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "NRCS Solar System | Solar, Electrical & Electronics in Pakistan",
    template: "%s | NRCS Solar System",
  },
  description: siteConfig.description,
  keywords: [
    "solar system Pakistan",
    "solar panels Peshawar",
    "NRCS Solar System",
    "on-grid solar",
    "off-grid solar",
    "hybrid solar system",
    "solar installation",
    "solar inverter battery",
    "electrical products",
    "electronics products",
  ],
  category: "Solar energy",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: siteConfig.name,
    title: "NRCS Solar System | Solar, Electrical & Electronics in Pakistan",
    description: siteConfig.description,
    images: [
      {
        url: "/logo.png",
        width: 2172,
        height: 724,
        alt: "NRCS Solar System",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NRCS Solar System | Solar, Electrical & Electronics in Pakistan",
    description: siteConfig.description,
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteConfig.name,
  description: siteConfig.description,
  telephone: siteConfig.phones.map((phone) => phone.label),
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.line,
    addressLocality: "Bara Bazar",
    addressRegion: "Khyber Pakhtunkhwa",
    addressCountry: "PK",
  },
  areaServed: ["Pakistan", "Khyber Pakhtunkhwa"],
  founder: {
    "@type": "Person",
    name: siteConfig.owner,
  },
  sameAs: [siteConfig.facebookUrl],
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Residential solar systems" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Commercial and industrial solar systems" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Solar installation, maintenance and repair" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Electrical products" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Electronics products" } },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <Providers>
          <SmoothScroll />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <ContactFloat />
        </Providers>
      </body>
    </html>
  );
}
