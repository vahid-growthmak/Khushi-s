import { Reveal } from "@/components/ui/Reveal";
import { Star } from "@/components/icons";
import { TESTIMONIALS } from "@/lib/site";

export function Testimonials() {
  return (
    <section aria-labelledby="loved-heading" className="shell py-20 sm:py-28">
      <h2 id="loved-heading" className="sr-only">What guests say</h2>
      <div className="grid gap-3 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <Reveal as="figure" key={i} delay={i * 0.08} className="card flex h-full flex-col p-8">
            <div className="flex gap-1 text-[var(--color-orange)]">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} className="h-3.5 w-3.5" />
              ))}
            </div>
            <blockquote className="mt-5 flex-1 font-display text-[1.15rem] uppercase leading-snug tracking-wide text-[var(--color-cream)]">
              {t.quote}
            </blockquote>
            <figcaption className="mt-6 border-t border-[var(--color-line)] pt-4 text-[0.8rem]">
              <span className="block text-[var(--color-cream-dim)]">{t.name}</span>
              <span className="text-[var(--color-cream-faint)]">{t.detail}</span>
            </figcaption>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-5 text-center">
        <p className="text-[0.74rem] italic text-[var(--color-cream-faint)]">
          Placeholder quotes — to be replaced with real, attributed reviews.
        </p>
      </Reveal>
    </section>
  );
}
