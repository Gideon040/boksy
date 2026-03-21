import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Boksie — Stuur een digitaal cadeau in 10 seconden",
  description:
    "Verjaardag vergeten? Stuur een Boksie via WhatsApp. De ontvanger kiest zelf een cadeau uit onze curated selectie.",
  openGraph: {
    title: "Boksie — Het perfecte last-minute cadeau",
    description: "Stuur een digitaal cadeau in 10 seconden via WhatsApp. Zij kiezen zelf!",
    siteName: "Boksie",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl">
      <body className="font-body">{children}</body>
    </html>
  );
}
