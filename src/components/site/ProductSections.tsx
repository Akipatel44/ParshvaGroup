import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export type ProductSection = { heading: string; body: ReactNode };

const ACRONYMS = /\b(pvc|epdm|nbr|sbr|evm|ptfe|hvac)\b/gi;

/** Older copy uses ALL-CAPS headings; render those in sentence case, leave the rest alone. */
function sentenceCase(heading: string) {
  if (heading !== heading.toUpperCase()) return heading;
  const lower = heading.toLowerCase();
  return (lower.charAt(0).toUpperCase() + lower.slice(1)).replace(ACRONYMS, (m) => m.toUpperCase());
}

/** Long-form copy for products from the wider range (existing site content). */
export function ProductSections({ sections }: { sections: ProductSection[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {sections.map((s, i) => (
        <Reveal key={s.heading + i} className="grid gap-3 py-8 md:grid-cols-12 md:gap-10 md:py-10">
          <div className="md:col-span-4">
            <p className="font-mono text-xs text-ink/35">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-1.5 text-lg font-semibold text-ink sm:text-xl md:mt-2 md:text-2xl">{sentenceCase(s.heading)}</h3>
          </div>
          <div className="space-y-4 text-[0.97rem] leading-relaxed text-ink-soft md:col-span-8 [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-ink [&_ul]:space-y-2">
            {s.body}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
