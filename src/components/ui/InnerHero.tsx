import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

/* Inner-page hero: a sticky left image-tile carrying one giant Forum word,
   with the page's content rendered on the right. Mirrors Qitchen's inner pages. */
export function InnerHero({
  word,
  label,
  img,
  imgAlt,
  children,
  footer,
}: {
  word: string;
  label: string;
  img: string;
  imgAlt: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <section className="shell pt-24 sm:pt-28">
      <div className="grid gap-3 lg:grid-cols-[1fr_1.5fr] lg:items-start">
        {/* Sticky image-tile */}
        <Reveal className="lg:sticky lg:top-24">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-line)] lg:aspect-[3/4]">
            <Image
              src={img}
              alt={imgAlt}
              fill
              priority
              sizes="(min-width:1024px) 38vw, 100vw"
              className="object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/90 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <p className="label mb-2 !text-[var(--color-tan)]">{label}</p>
              <h1 className="font-display text-[clamp(2.6rem,5.5vw,4.5rem)] uppercase leading-none text-[var(--color-cream)]">
                {word}
              </h1>
            </div>
          </div>
          {footer && <div className="mt-3 hidden lg:block">{footer}</div>}
        </Reveal>

        {/* Content */}
        <div>{children}</div>
      </div>
    </section>
  );
}
