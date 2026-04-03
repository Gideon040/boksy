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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Nunito:wght@400;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body">{children}</body>
    </html>
  );
}
