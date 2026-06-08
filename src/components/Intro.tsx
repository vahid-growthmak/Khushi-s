import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Star } from "@/components/icons";

const BADGES = [
  { big: "Est. 1947", small: "Scotland's oldest" },
  { big: "78 Years", small: "Three generations" },
  { big: "Old Town", small: "Forrest Road, EH1" },
];

export function Intro() {
  return (
    <section aria-labelledby="intro-heading" className="shell py-4">
      <div className="grid gap-3 lg:grid-cols-[1fr_1fr]">
        {/* Story card */}
        <Reveal className="card flex flex-col justify-between p-8 sm:p-10">
          <div>
            <div className="ornament justify-start">
              <span className="label !text-[var(--color-orange)]">Since 1947</span>
              <span className="diamond" />
            </div>
            <h2
              id="intro-heading"
              className="mt-5 font-display text-[clamp(1.8rem,4vw,3rem)] uppercase leading-[0.95] text-[var(--color-cream)]"
            >
              One family.
              <br />
              Seventy-eight years.
            </h2>
            <p className="mt-5 max-w-md text-[var(--color-cream-dim)]">
              Khushi Mohammed opened his first curry house near the university in 1947.
              His wife, Mrs Khushi, ran the kitchen for thirty years. Three generations
              on, the family still cooks — back near where it all began.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[var(--color-line)] pt-6">
            {BADGES.map((b) => (
              <div key={b.big}>
                <p className="font-display text-xl text-[var(--color-cream)]">{b.big}</p>
                <p className="mt-1 text-[0.72rem] uppercase tracking-[0.14em] text-[var(--color-cream-faint)]">
                  {b.small}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Image + rating card */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-[1.4fr_1fr]">
          <Reveal className="relative min-h-[240px] overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-line)]">
            <Image
              src="/images/interior/table-banquette.webp"
              alt="A laid table at Khushi's, Edinburgh"
              fill
              sizes="(min-width:1024px) 40vw, 100vw"
              className="object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/70 to-transparent" />
          </Reveal>
          <Reveal delay={0.08} className="card flex flex-col items-center justify-center p-8 text-center">
            <div className="flex gap-1 text-[var(--color-orange)]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4" />
              ))}
            </div>
            <p className="mt-4 font-display text-xl uppercase text-[var(--color-cream)]">
              Loved for generations
            </p>
            <p className="mt-2 max-w-xs text-[0.88rem] text-[var(--color-cream-dim)]">
              The same Edinburgh families, decade after decade — and the visitors who
              come looking for the original.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
