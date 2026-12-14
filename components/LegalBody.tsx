import type { ReactNode } from "react";

const display = "font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif]";

function inline(text: string): ReactNode[] {
  const re = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|`[^`]+`)/g;
  return text.split(re).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={i} className="text-[0.92em]">
          {part.slice(1, -1)}
        </code>
      );
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return (
        <a key={i} href={link[2]} className="underline decoration-[#5E7D4F] underline-offset-2">
          {link[1]}
        </a>
      );
    }
    return part;
  });
}

export function LegalBody({ markdown }: { markdown: string }) {
  const lines = markdown.replace(/<!--[\s\S]*?-->/g, "").replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let list: string[] = [];

  const flush = () => {
    if (!list.length) return;
    blocks.push(
      <ul key={`ul-${blocks.length}`} className="my-4 list-disc space-y-2 pl-5">
        {list.map((item, i) => (
          <li key={i}>{inline(item)}</li>
        ))}
      </ul>,
    );
    list = [];
  };

  lines.forEach((raw, index) => {
    const line = raw.trim();
    if (!line) {
      flush();
      return;
    }
    if (line.startsWith("- ")) {
      list.push(line.slice(2));
      return;
    }
    flush();
    if (line.startsWith("## ")) {
      blocks.push(
        <h2 key={index} className={`${display} mt-10 text-[28px] uppercase leading-tight text-[#21492C]`}>
          {inline(line.slice(3))}
        </h2>,
      );
      return;
    }
    if (line.startsWith("# ")) {
      blocks.push(
        <h1 key={index} className={`${display} text-[34px] uppercase leading-tight text-[#21492C] md:text-[40px]`}>
          {inline(line.slice(2))}
        </h1>,
      );
      return;
    }
    blocks.push(
      <p key={index} className="mt-4">
        {inline(line)}
      </p>,
    );
  });
  flush();

  return <>{blocks}</>;
}
