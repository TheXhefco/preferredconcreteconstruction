import type { Metadata } from "next";
import { Archivo_Black, Archivo, Oswald, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileBar from "@/components/layout/MobileBar";

const archivoBlack = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-ab",
  display: "swap",
});

const archivo = Archivo({
  weight: ["400", "700", "800"],
  subsets: ["latin"],
  variable: "--font-ar",
  display: "swap",
});

const oswald = Oswald({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-os",
  display: "swap",
});

const inter = Inter({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-it",
  display: "swap",
});

export const metadata: Metadata = {
  icons: {
    icon: "/logos/logo.png",
    shortcut: "/logos/logo.png",
    apple: "/logos/logo.png",
  },
  title: {
    default: "Preferred Concrete Construction | Minnesota Concrete Contractor",
    template: "%s | Preferred Concrete Construction",
  },
  description:
    "Full-service concrete and masonry contractor serving Minnesota and the upper Midwest since 2000. Residential, commercial, multi-family, and masonry. A+ BBB rated. 5-star rated.",
  keywords: [
    "concrete contractor Minnesota",
    "commercial concrete",
    "residential concrete Big Lake MN",
    "masonry contractor",
    "concrete flatwork",
    "PCC concrete",
  ],
  authors: [{ name: "Preferred Concrete Construction, Inc." }],
  openGraph: {
    type: "website",
    siteName: "Preferred Concrete Construction",
    title: "Preferred Concrete Construction | Poured to Perfection Since 2000",
    description:
      "Full-service concrete and masonry contractor — from homeowner driveways to multi-million-dollar commercial pours. Serving MN, ND, SD, IA, WI.",
  },
  robots: { index: true, follow: true },
  other: {
    "schema:LocalBusiness": JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: "Preferred Concrete Construction, Inc.",
      telephone: "+17632630472",
      email: "boaz@preferredconcreteconstruction.com",
      url: "https://preferredconcreteconstruction.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "16138 149th Street SE",
        addressLocality: "Big Lake",
        addressRegion: "MN",
        postalCode: "55309",
        addressCountry: "US",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5.0",
        reviewCount: "4",
      },
      openingHours: "Mo-Fr 08:00-17:00",
    }),
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${archivoBlack.variable} ${archivo.variable} ${oswald.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileBar />
      </body>
    </html>
  );
}

