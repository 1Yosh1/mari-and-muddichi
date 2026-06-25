import type { Metadata } from "next";
import { Playfair_Display, Lato, Dancing_Script } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SpeedInsights } from "@vercel/speed-insights/next";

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
  description: "Street Food Gourmet nel cuore di Messina. Tartare di pesce fresco, panini gourmet e sapori del Mediterraneo. Gourmet street food in the heart of Messina.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className={`${playfair.variable} ${lato.variable} ${dancing.variable}`} suppressHydrationWarning>
      <body>
        <Navbar />
        <main style={{ flex: 1 }}>{children}</main>
        <Footer />
        <SpeedInsights />
      </body>
    </html>
  );
}
