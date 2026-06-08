import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { BookButton } from "@/components/ui/BookButton";
import { FEATURED_MENU } from "@/lib/site";

export function Menu() {
  return (
    <section id="menu" aria-labelledby="menu-heading" className="shell py-20 sm:py-28">
      <div className="grid gap-3 lg:grid-cols-[1fr_1.5fr] lg:items-start">
        {/* Sticky left image-tile */}
        <Reveal className="relative lg:sticky lg:top-24">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-line)] lg:aspect-[3/4]">
            <Image
              src="/images/food/tandoori-platter.webp"
              alt="A chargrilled tandoor platter at Khushi's"
              fill
              sizes="(min-width:1024px) 38vw, 100vw"
              className="object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/85 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <p className="label mb-2 !text-[var(--color-tan)]">Cooked to order</p>
              <h2 id="menu-heading" className="font-display text-[clamp(2.4rem,5vw,4rem)] uppercase leading-none text-[var(--color-cream)]">
                The Menu
              </h2>
            </div>
          </div>
          <div className="mt-3 hidden lg:block">
            <BookButton variant="outline" size="md" href="/menu" external={false} withArrow className="w-full">
              See the full menu
            </BookButton>
          </div>
        </Reveal>

        {/* Menu list */}
        <div className="space-y-12">
          {FEATURED_MENU.map((cat) => (
            <div key={cat.key}>
              <Reveal>
                <div className="ornament">
                  <span className="diamond" />
                  <h3 className="font-display text-xl uppercase tracking-[0.1em] text-[var(--color-cream)]">
                    {cat.title}
                  </h3>
                  <span className="diamond" />
                </div>
              </Reveal>

              <ul className="mt-6 divide-y divide-[var(--color-line)]">
                {cat.items.map((item, i) => (
                  <Reveal as="li" key={item.name} delay={i * 0.05}>
                    <div className="group flex items-center gap-4 py-4">
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[var(--color-line)]">
                        <Image
                          src={item.img}
                          alt={item.name}
                          fill
                          sizes="64px"
                          className="object-cover transition-transform duration-700 ease-[var(--ease-warm)] group-hover:scale-110"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-3">
                          <h4 className="font-display text-lg uppercase tracking-wide text-[var(--color-cream)]">
                            {item.name}
                          </h4>
                          {item.tag && (
                            <span className="shrink-0 text-[0.66rem] uppercase tracking-[0.16em] text-[var(--color-orange)]">
                              {item.tag}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-[0.86rem] leading-snug text-[var(--color-cream-dim)]">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}

          <Reveal className="lg:hidden">
            <BookButton variant="outline" size="md" href="/menu" external={false} withArrow className="w-full">
              See the full menu
            </BookButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
