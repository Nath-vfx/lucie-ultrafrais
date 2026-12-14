import { readFileSync } from "node:fs";
import path from "node:path";
import { Nav } from "@/components/templates/japanese-yakitori-restaurant-website-hibana/Hero";
import Footer from "@/components/templates/japanese-yakitori-restaurant-website-hibana/Footer";
import { LegalBody } from "@/components/LegalBody";

export function readLegal(file: string) {
  return readFileSync(path.join(process.cwd(), "content-import", file), "utf8");
}

export function preparePrivacy(raw: string) {
  const lines = raw.replace(/<!--[\s\S]*?-->/g, "").split("\n");
  const out: string[] = [];
  let skip = false;
  for (const line of lines) {
    if (line.startsWith("**2. Mesure")) {
      skip = true;
      out.push(
        "**2. Mesure d'audience**",
        "",
        "Ce site statique ne dépose pas de cookie de mesure d'audience et n'utilise pas Google Analytics. Aucune donnée de navigation n'est envoyée à un outil de statistiques, et aucun bandeau cookies n'est affiché.",
        "",
      );
      continue;
    }
    if (skip) {
      if (line.startsWith("**Destinataires")) skip = false;
      else continue;
    }
    if (line.startsWith("Le cookie Google Analytics")) {
      out.push(
        "Ce site ne dépose pas de cookie Google Analytics : aucune donnée d'audience n'est transférée vers Google ou les États-Unis.",
      );
      continue;
    }
    out.push(line.replace(/, mesure d.audience/g, ""));
  }
  return out.join("\n");
}

export function LegalPage({ markdown }: { markdown: string }) {
  return (
    <main className="bg-[#5E7D4F]">
      <Nav />
      <div className="h-[88px] md:h-[calc(124px*100vw/1440)]" />
      <article className="bg-[#F6F1E6] px-[24px] py-[48px] text-[#333333] md:px-[48px] md:py-[72px]">
        <div className="mx-auto max-w-[760px] font-['Poppins',sans-serif] text-[17px] leading-[1.65]">
          <LegalBody markdown={markdown} />
        </div>
      </article>
      <Footer />
    </main>
  );
}
