import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Journey } from "@/components/Journey";
import { InnerHero } from "@/components/ui/InnerHero";
import { Reveal } from "@/components/ui/Reveal";
import { BookButton } from "@/components/ui/BookButton";
import { Star } from "@/components/icons";

export const metadata: Metadata = {
  title: "Our Story — Khushi's | Scotland's Oldest Indian Restaurant, Since 1947",
  description:
    "Family-run since 1947, Khushi's is Scotland's oldest Indian restaurant. Three generations, one kitchen, and the long way home across Edinburgh's Old Town — now on Forrest Road.",
};

const VALUES = [
  { title: "Family First", body: "Three generations behind the pass. The recipes are inherited, not bought in." },
  { title: "Cooked to Order", body: "No takeaway, no shortcuts. Everything is made when you sit down to eat it." },
  { title: "Everyone Welcome", body: "Vegetarian, vegan, gluten-free — built so the whole table eats together." },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main">
        <InnerHero
          word="Our Story"
          label="Since 1947"
          img="/images/interior/dining-room.webp"
          imgAlt="The Khushi's dining room in Edinburgh's Old Town"
          footer={
            <BookButton variant="cream" size="md" className="w-full">
              Book a table
            </BookButton>
          }
        >
          <div className="ornament justify-start">
            <span className="label !text-[var(--color-orange)]">The Beginning</span>
            <span className="diamond" />
          </div>
          <h2 className="mt-5 font-display text-[clamp(1.8rem,4vw,3rem)] uppercase leading-[0.95] text-[var(--color-cream)]">
            One family.
            <br />
            Seventy-eight years.
          </h2>
          <div className="mt-6 space-y-4 text-[var(--color-cream-dim)]">
            <p>
              In 1947, Khushi Mohammed opened a small curry house near Edinburgh University —
              Punjabi stews for a newly-arrived community, and for the curious locals who
              wandered in. The word for happiness gave the place its name.
            </p>
            <p>
              His wife, Hamida — Mrs Khushi — took the kitchen and ran it for thirty years,
              raising seven children behind the pass and cooking the dishes the family still
              makes today. Through new addresses, new generations and a fire that might have
              ended it all, Khushi&rsquo;s kept going.
            </p>
            <p>
              In 2025 it came home to the university quarter, steps from where it began. Same
              family. Same welcome. Come hungry, leave happy.
            </p>
          </div>

          {/* Rating + badges */}
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {[
              { big: "Est. 1947", small: "Scotland's oldest" },
              { big: "3", small: "Generations" },
              { big: "8", small: "Edinburgh homes" },
            ].map((b) => (
              <Reveal key={b.big} className="card p-6 text-center">
                <p className="font-display text-2xl text-[var(--color-cream)]">{b.big}</p>
                <p className="mt-1 text-[0.72rem] uppercase tracking-[0.14em] text-[var(--color-cream-faint)]">{b.small}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="card mt-3 flex flex-col items-center gap-3 p-7 text-center">
            <div className="flex gap-1 text-[var(--color-orange)]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4" />
              ))}
            </div>
            <p className="font-display text-lg uppercase text-[var(--color-cream)]">Loved for generations</p>
            <p className="max-w-md text-[0.88rem] text-[var(--color-cream-dim)]">
              The same Edinburgh families return decade after decade — and visitors come
              looking for the original. We don&rsquo;t take it for granted.
            </p>
          </Reveal>
        </InnerHero>

        {/* Signature journey */}
        <Journey />

        {/* Values */}
        <section className="shell py-8">
          <div className="grid gap-3 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal as="div" key={v.title} delay={i * 0.08} className="card p-8">
                <span className="font-display text-[0.95rem] text-[var(--color-orange)]">0{i + 1}</span>
                <h3 className="mt-4 font-display text-xl uppercase text-[var(--color-cream)]">{v.title}</h3>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-[var(--color-cream-dim)]">{v.body}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="shell py-12">
          <Reveal className="card flex flex-col items-center gap-6 p-10 text-center">
            <h2 className="font-display text-[clamp(1.8rem,4vw,3rem)] uppercase leading-[0.95] text-[var(--color-cream)]">
              Be part of the next chapter.
            </h2>
            <BookButton variant="cream" size="lg">Reserve a table</BookButton>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
