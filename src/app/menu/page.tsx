import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { InnerHero } from "@/components/ui/InnerHero";
import { Reveal } from "@/components/ui/Reveal";
import { BookButton } from "@/components/ui/BookButton";
import { FULL_MENU, DRINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Menu — Khushi's | Tandoor, Curries & Spice-Led Bar, Edinburgh",
  description:
    "The Khushi's menu — chargrilled tandoor, slow-cooked North Indian and Punjabi curries, regional specialities, a full vegetarian and vegan selection, and a spice-led bar. Cooked to order in Edinburgh's Old Town.",
};

export default function MenuPage() {
  return (
    <>
      <Header />
      <main id="main">
        <InnerHero
          word="The Menu"
          label="Cooked to order"
          img="/images/food/tandoori-platter.webp"
          imgAlt="A chargrilled tandoor platter at Khushi's"
          footer={
            <BookButton variant="cream" size="md" className="w-full">
              Book a table
            </BookButton>
          }
        >
          <p className="max-w-xl text-[var(--color-cream-dim)]">
            North Indian and Punjabi roots, regional specialities from Kerala and the coast,
            and a tandoor that does the heavy lifting. Everything is made when you order it —
            no takeaway, no shortcuts. A full vegetarian, vegan and gluten-free selection runs
            right through the menu.
          </p>

          <div className="mt-12 space-y-12">
            {FULL_MENU.map((cat) => (
              <div key={cat.key} id={cat.key}>
                <Reveal>
                  <div className="ornament">
                    <span className="diamond" />
                    <h2 className="font-display text-xl uppercase tracking-[0.1em] text-[var(--color-cream)]">
                      {cat.title}
                    </h2>
                    <span className="diamond" />
                  </div>
                </Reveal>
                <ul className="mt-6 divide-y divide-[var(--color-line)]">
                  {cat.items.map((item, i) => (
                    <Reveal as="li" key={item.name} delay={i * 0.04}>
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
                            <h3 className="font-display text-lg uppercase tracking-wide text-[var(--color-cream)]">
                              {item.name}
                            </h3>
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

            {/* Drinks */}
            <div id="drinks">
              <Reveal>
                <div className="ornament">
                  <span className="diamond" />
                  <h2 className="font-display text-xl uppercase tracking-[0.1em] text-[var(--color-cream)]">
                    From the Bar
                  </h2>
                  <span className="diamond" />
                </div>
              </Reveal>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {DRINKS.map((d, i) => (
                  <Reveal as="li" key={d.name} delay={i * 0.05} className="card flex items-baseline justify-between gap-3 p-5">
                    <div>
                      <h3 className="font-display text-lg uppercase tracking-wide text-[var(--color-cream)]">{d.name}</h3>
                      <p className="mt-1 text-[0.84rem] text-[var(--color-cream-dim)]">{d.desc}</p>
                    </div>
                    <span className="shrink-0 text-[0.64rem] uppercase tracking-[0.16em] text-[var(--color-tan)]">{d.tag}</span>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>

          <Reveal className="mt-12 rounded-[var(--radius-card)] border border-[var(--color-line)] bg-[var(--color-panel)] p-7 text-center">
            <p className="text-[var(--color-cream-dim)]">
              Allergies or dietary needs? We keep a full allergen menu and will happily guide
              the whole table — just let us know when you book.
            </p>
            <div className="mt-5 flex justify-center">
              <BookButton variant="orange" size="md">Reserve a table</BookButton>
            </div>
            <p className="mt-4 text-[0.72rem] italic text-[var(--color-cream-faint)]">
              Sample menu — dishes and prices to be confirmed with the restaurant.
            </p>
          </Reveal>
        </InnerHero>
        <div className="h-20" />
      </main>
      <Footer />
    </>
  );
}
