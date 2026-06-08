"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { JOURNEY } from "@/lib/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BookButton } from "@/components/ui/BookButton";

export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 65%"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 28, restDelta: 0.001 });

  return (
    <section id="story" aria-labelledby="story-heading" className="shell py-20 sm:py-28">
      <SectionHeading
        center
        label="The Long Way Home"
        title={
          <>
            Eight homes.
            <br />
            Back near where it began.
          </>
        }
      />
      <p className="mx-auto mt-5 max-w-xl text-center text-[var(--color-cream-dim)]">
        For seventy-eight years Khushi&rsquo;s has moved across Edinburgh&rsquo;s Old Town
        — through fire, through generations — and in 2025 it came home to the university
        quarter, steps from the very first kitchen.
      </p>

      <div ref={ref} className="relative mx-auto mt-16 max-w-3xl">
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-[var(--color-line-strong)] md:left-1/2 md:-translate-x-1/2" />
        <motion.div
          aria-hidden
          style={{ scaleY: reduce ? 1 : lineScale }}
          className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-[var(--color-orange)] md:left-1/2 md:-translate-x-1/2"
        />

        <ol className="space-y-10 md:space-y-14">
          {JOURNEY.map((stop, i) => {
            const left = i % 2 === 0;
            return (
              <li key={stop.place} className="relative pl-8 md:pl-0">
                <span className="absolute left-[3px] top-2 z-10 -translate-x-1/2 md:left-1/2">
                  <span
                    className={`block h-2.5 w-2.5 rotate-45 ${
                      stop.fire
                        ? "bg-[var(--color-cta)]"
                        : stop.home
                          ? "bg-[var(--color-orange)] ring-4 ring-[var(--color-orange)]/20"
                          : "bg-[var(--color-cream-faint)]"
                    }`}
                  />
                </span>
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-12% 0px" }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className={`md:w-[calc(50%-2rem)] ${left ? "md:mr-auto md:pr-8 md:text-right" : "md:ml-auto md:pl-8"}`}
                >
                  <span className="label !text-[var(--color-orange)]">{stop.years}</span>
                  <h3 className={`mt-1.5 font-display text-2xl uppercase ${stop.home ? "text-[var(--color-orange)]" : "text-[var(--color-cream)]"}`}>
                    {stop.place}
                  </h3>
                  <p className="mt-2 text-[0.92rem] leading-relaxed text-[var(--color-cream-dim)]">
                    {stop.note}
                  </p>
                  {stop.fire && (
                    <span className="mt-2 inline-block text-[0.7rem] uppercase tracking-[0.16em] text-[var(--color-cta)]">
                      Rebuilt, not undone
                    </span>
                  )}
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mt-14 max-w-xl text-center"
      >
        <p className="font-display text-xl uppercase text-[var(--color-cream)]">
          The story isn&rsquo;t finished.
        </p>
        <div className="mt-6 flex justify-center">
          <BookButton size="lg" variant="cream">Take your seat</BookButton>
        </div>
      </motion.div>
    </section>
  );
}
