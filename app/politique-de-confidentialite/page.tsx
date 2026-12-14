import type { Metadata } from "next";
import { LegalPage, preparePrivacy, readLegal } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Politique de confidentialité — Lucie Ultrafrais",
};

export default function PolitiqueConfidentialite() {
  return <LegalPage markdown={preparePrivacy(readLegal("privacy.md"))} />;
}
