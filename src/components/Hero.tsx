"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Instagram, Facebook, TikTok } from "@/components/icons";
import { SOCIALS, BOOKING_URL } from "@/lib/site";

const TILES = [
  { label: "The Menu", href: "/menu", img: "/images/food/tandoori-platter.webp", alt: "Chargrilled tandoor dishes at Khushi's" },
  { label: "Reserve a table", href: BOOKING_URL, img: "/images/interior/table-banquette.webp", alt: "A laid table at Khushi's", external: true },
  { label: "Our Story", href: "/about", img: "/images/interior/dining-room.webp", alt: "The Khushi's dining room" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative pt-20 sm:pt-24">
      <div className="shell">
        <div className="grid gap-3 lg:grid-cols-[1.72fr_1fr]">
          {/* Main panel */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="grain relative flex min-h-[78svh] flex-col justify-end overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-line)] bg-[var(--color-panel)] p-7 sm:min-h-[82svh] sm:p-10"
          >
            {/* stone-dark backdrop */}
            <div className="absolute inset-0">
              <Image
                src="/images/interior/dining-room.webp"
                alt=""
                fill
                priority
                sizes="(min-width:1024px) 65vw, 100vw"
                className="kenburns object-cover opacity-30"
                aria-hidden
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)] via-[var(--color-ink)]/55 to-[var(--color-ink)]/70" />
            </div>

            {/* circular dish */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, ease }}
              className="pointer-events-none absolute left-1/2 top-[8%] aspect-square w-[58%] max-w-[420px] -translate-x-1/2 overflow-hidden rounded-full shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] sm:top-[6%]"
            >
              <Image
                src="/images/food/paneer-tomato.webp"
                alt="A signature curry at Khushi's, plated in a hand-thrown bowl"
                fill
                priority
                sizes="420px"
                className="object-cover"
              />
            </motion.div>

            {/* headline */}
            <div className="relative">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease }}
                className="label mb-4"
              >
                Scotland&rsquo;s oldest Indian restaurant
              </motion.p>
              <motion.h1
                id="hero-heading"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.3, ease }}
                className="font-display text-[clamp(2.8rem,8.5vw,7rem)] uppercase leading-[0.86] text-[var(--color-cream)]"
              >
                Come hungry,
                <br />
                leave happy
              </motion.h1>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.6 }}
                className="mt-6 flex items-center gap-4"
              >
                <span className="label text-[var(--color-cream-faint)]">Since 1947</span>
                <span className="h-px w-8 bg-[var(--color-line-strong)]" />
                <div className="flex gap-2.5">
                  {[
                    { href: SOCIALS.instagram, Icon: Instagram, label: "Instagram" },
                    { href: SOCIALS.facebook, Icon: Facebook, label: "Facebook" },
                    { href: SOCIALS.tiktok, Icon: TikTok, label: "TikTok" },
                  ].map(({ href, Icon, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="text-[var(--color-cream-dim)] transition-colors hover:text-[var(--color-cream)]"
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: nav-tile stack */}
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {TILES.map((tile, i) => (
              <motion.a
                key={tile.label}
                href={tile.href}
                target={tile.external ? "_blank" : undefined}
                rel={tile.external ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 + i * 0.12, ease }}
                className="group relative flex min-h-[150px] items-end overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-line)] lg:min-h-0 lg:flex-1"
              >
                <Image
                  src={tile.img}
                  alt={tile.alt}
                  fill
                  sizes="(min-width:1024px) 30vw, 33vw"
                  className="object-cover opacity-70 transition-all duration-700 ease-[var(--ease-warm)] group-hover:scale-105 group-hover:opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/90 via-transparent to-transparent" />
                <div className="relative flex w-full items-center justify-between p-5">
                  <span className="font-display text-xl uppercase tracking-wide text-[var(--color-cream)]">
                    {tile.label}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-line-strong)] bg-[var(--color-ink)]/40 text-[var(--color-cream)] transition-colors group-hover:bg-[var(--color-cream)] group-hover:text-[var(--color-ink)]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
