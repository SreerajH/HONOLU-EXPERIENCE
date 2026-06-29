import type { Metadata } from "next";
import { Fraunces, Work_Sans, Caveat } from "next/font/google";
import "./globals.css";
import { farm } from "@/lib/farm";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["400", "500"],
  display: "swap",
});

const description =
  "Honolu Experience — Earth & Harvest. A luxury farm stay where slow days and fresh food meet in golden-hour fields. Wake to morning harvests, dine under open skies, and sleep in beautifully appointed farm cottages.";

export const metadata: Metadata = {
  metadataBase: new URL(farm.url),
  title: {
    default: "Honolu Experience | Earth & Harvest — Luxury Farm Stay",
    template: "%s · Honolu Experience",
  },
  description,
  keywords: [
    "Honolu Experience",
    "luxury farm stay India",
    "farm to table resort",
    "agritourism India",
    "Earth and Harvest",
    "farm cottage stay",
    "nature stay India",
  ],
  authors: [{ name: farm.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: farm.url,
    siteName: farm.name,
    title: "Honolu Experience — Slow days, grown well.",
    description,
    images: [{ url: "/images/hero-farm.jpg", width: 1200, height: 800 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Honolu Experience — Slow days, grown well.",
    description,
    images: ["/images/hero-farm.jpg"],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  "@id": `${farm.url}/#farm`,
  name: farm.name,
  description,
  url: farm.url,
  telephone: farm.phone,
  image: `${farm.url}/images/hero-farm.jpg`,
  priceRange: "₹₹₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: farm.address.line1,
    addressLocality: farm.address.locality,
    addressRegion: farm.address.region,
    postalCode: farm.address.postalCode,
    addressCountry: farm.address.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: farm.geo.latitude,
    longitude: farm.geo.longitude,
  },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Farm-to-Table Dining", value: true },
    { "@type": "LocationFeatureSpecification", name: "Private Sit-outs", value: true },
    { "@type": "LocationFeatureSpecification", name: "Morning Harvest Walks", value: true },
    { "@type": "LocationFeatureSpecification", name: "Bonfire Evenings", value: true },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${fraunces.variable} ${workSans.variable} ${caveat.variable} bg-cream font-body text-charcoal antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
