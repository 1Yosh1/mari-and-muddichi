import type { Metadata } from "next";
import { Playfair_Display, Lato, Dancing_Script } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageContext";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const lato = Lato({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  variable: "--font-lato",
});

const dancing = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing",
  weight: ["700"],
});

export const metadata: Metadata = {
  title: "Mari & Muddichi | Street Food Gourmet · Messina",
  description:
    "Street Food Gourmet nel cuore di Messina. Tartare di pesce fresco, panini gourmet e sapori del Mediterraneo. Gourmet street food in the heart of Messina.",
  keywords: [
    "ristorante Messina",
    "Italian restaurant Messina",
    "street food Messina",
    "street food gourmet",
    "pesce fresco Messina",
    "tartare di pesce",
    "cucina siciliana",
    "Mari e Muddichi",
    "ristorante siciliano",
    "seafood Messina",
    "delivery Messina",
    "cibo di mare Messina",
  ],
  openGraph: {
    title: "Mari & Muddichi | Street Food Gourmet · Messina",
    description:
      "Cucina di mare d'autore nel cuore di Messina — ingredienti locali, sapori senza confini.",
    url: "https://marimuddichi.it",
    siteName: "Mari & Muddichi",
    locale: "it_IT",
    type: "website",
    images: [
      {
        url: "https://marimuddichi.it/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Mari & Muddichi — Street Food Gourmet Messina",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mari & Muddichi | Street Food Gourmet · Messina",
    description:
      "Cucina di mare d'autore nel cuore di Messina — ingredienti locali, sapori senza confini.",
    images: ["https://marimuddichi.it/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

// JSON-LD structured data for the restaurant
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Mari & Muddichi",
  description: "Street Food Gourmet nel cuore di Messina",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Via del Porto, 14",
    addressLocality: "Messina",
    addressRegion: "Sicilia",
    postalCode: "98122",
    addressCountry: "IT",
  },
  telephone: "+390901234567",
  email: "info@marimuddichi.it",
  servesCuisine: "Italian, Seafood",
  priceRange: "€€",
  openingHours: ["Tu-Su 19:30-22:30"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className={`${playfair.variable} ${lato.variable} ${dancing.variable}`} suppressHydrationWarning>
      <body>
        {/* JSON-LD: Restaurant structured data for search engines */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <Navbar />
          <main style={{ flex: 1 }}>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
