import type { Metadata } from "next";
import OrderWizard from "@/components/bestellen/OrderWizard";

export const metadata: Metadata = {
  title: "Stel je Boksie samen — Boksie",
  description: "Kies een gelegenheid, bepaal het bedrag, maak het persoonlijk en verstuur via WhatsApp.",
};

export default function BestelPage() {
  return <OrderWizard />;
}
