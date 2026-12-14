import type { Metadata } from "next";
import { LegalPage, readLegal } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Mentions légales — Lucie Ultrafrais",
};

export default function MentionsLegales() {
  return <LegalPage markdown={readLegal("mentions.md")} />;
}
