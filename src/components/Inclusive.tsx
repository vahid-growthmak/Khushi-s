import { Reveal } from "@/components/ui/Reveal";
import { Leaf } from "@/components/icons";

const TAGS = ["Vegetarian", "Vegan", "Gluten-free", "Group set menus", "Full allergen menu"];

export function Inclusive() {
  return (
    <section aria-labelledby="inclusive-heading" className="shell py-4">
      <Reveal className="card flex flex-col items-center gap-6 p-8 text-center sm:flex-row sm:justify-between sm:p-10 sm:text-left">
        <div className="flex items-center gap-4">
          <Leaf className="h-7 w-7 shrink-0 text-[var(--color-orange)]" aria-hidden />
          <div>
            <h2 id="inclusive-heading" className="font-display text-xl uppercase text-[var(--color-cream)]">
              Bring everyone. No one sits this one out.
            </h2>
            <p className="mt-1 text-[0.88rem] text-[var(--color-cream-dim)]">
              A full vegetarian and vegan menu, gluten-free throughout, and group set menus
              so the whole table feasts together.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {TAGS.map((t) => (
            <span
              key={t}
              className="rounded-full border border-[var(--color-line-strong)] px-4 py-1.5 text-[0.74rem] uppercase tracking-[0.1em] text-[var(--color-cream-dim)]"
            >
              {t}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
