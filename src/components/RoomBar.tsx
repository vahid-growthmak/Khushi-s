import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function RoomBar() {
  return (
    <section aria-labelledby="room-heading" className="shell py-20 sm:py-28">
      <SectionHeading
        label="The Room & The Bar"
        title={
          <>
            Warm, colourful,
            <br />
            worth the table.
          </>
        }
      />

      <div className="mt-12 grid gap-3 lg:grid-cols-[1.4fr_1fr]">
        {/* Big interior */}
        <Reveal className="relative min-h-[320px] overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-line)] lg:min-h-[460px]">
          <Image
            src="/images/interior/dining-room.webp"
            alt="The Khushi's dining room — brass lanterns, deep colour and the neon sign"
            fill
            sizes="(min-width:1024px) 55vw, 100vw"
            className="object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/70 to-transparent" />
          <p className="absolute bottom-6 left-6 max-w-xs font-display text-lg uppercase text-[var(--color-cream)]">
            Upper-casual, with character — not gloss.
          </p>
        </Reveal>

        {/* Cocktails column */}
        <div className="grid gap-3">
          <Reveal className="relative min-h-[180px] overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-line)]">
            <Image
              src="/images/drinks/berry-blush.webp"
              alt="The Berry Blush cocktail at the Khushi's bar"
              fill
              sizes="(min-width:1024px) 35vw, 100vw"
              className="object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/85 to-transparent" />
            <div className="absolute bottom-5 left-5">
              <p className="font-display text-lg uppercase text-[var(--color-cream)]">Berry Blush</p>
              <p className="text-[0.82rem] text-[var(--color-cream-dim)]">Gin, ripe strawberry, zesty lime.</p>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="card flex flex-col justify-center p-7">
            <p className="font-display text-lg uppercase text-[var(--color-cream)]">Edinburgh Sunset</p>
            <p className="mt-1.5 text-[0.86rem] text-[var(--color-cream-dim)]">
              Saffron and fresh orange, lifted with sparkling soda — alcohol-free, and just
              as considered.
            </p>
            <p className="mt-4 text-[0.7rem] uppercase tracking-[0.16em] text-[var(--color-cream-faint)]">
              Spice-led bar · open daily
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
