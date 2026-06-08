"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { BookButton } from "@/components/ui/BookButton";

const PERKS = [
  "“Six Before Six” — roll a six before 6pm and your table’s food is on us",
  "A birthday treat every year",
  "Priority booking on the nights that fill",
  "Members-only tastings and event previews",
];

const PIPS: Record<number, [number, number][]> = {
  1: [[1, 1]],
  2: [[0, 0], [2, 2]],
  3: [[0, 0], [1, 1], [2, 2]],
  4: [[0, 0], [0, 2], [2, 0], [2, 2]],
  5: [[0, 0], [0, 2], [1, 1], [2, 0], [2, 2]],
  6: [[0, 0], [0, 2], [1, 0], [1, 2], [2, 0], [2, 2]],
};

function Die({ value }: { value: number }) {
  return (
    <div className="grid h-20 w-20 grid-cols-3 grid-rows-3 gap-1 rounded-2xl bg-[var(--color-cream)] p-3">
      {Array.from({ length: 9 }).map((_, idx) => {
        const r = Math.floor(idx / 3);
        const c = idx % 3;
        const on = PIPS[value]?.some(([pr, pc]) => pr === r && pc === c);
        return (
          <span key={idx} className="flex items-center justify-center" aria-hidden>
            <span className={`h-2.5 w-2.5 rounded-full ${on ? "bg-[var(--color-ink)]" : "bg-transparent"}`} />
          </span>
        );
      })}
    </div>
  );
}

export function Club() {
  const reduce = useReducedMotion();
  const [value, setValue] = useState(5);
  const [rolling, setRolling] = useState(false);
  const [won, setWon] = useState<boolean | null>(null);

  function roll() {
    if (rolling) return;
    setRolling(true);
    setWon(null);
    let ticks = 0;
    const seq = [3, 6, 2, 5, 1, 4, 6, 2, 6];
    const iv = setInterval(() => {
      setValue(seq[ticks % seq.length]);
      ticks += 1;
      if (ticks > 8) {
        clearInterval(iv);
        const final = seq[(ticks - 1) % seq.length];
        setValue(final);
        setWon(final === 6);
        setRolling(false);
      }
    }, 110);
  }

  return (
    <section id="club" aria-labelledby="club-heading" className="shell py-4">
      <div className="card grid items-center gap-10 p-8 sm:p-12 lg:grid-cols-2">
        <div>
          <div className="ornament justify-start">
            <span className="label !text-[var(--color-orange)]">The 1947 Club</span>
            <span className="diamond" />
          </div>
          <h2 id="club-heading" className="mt-5 font-display text-[clamp(1.9rem,4vw,3rem)] uppercase leading-[0.95] text-[var(--color-cream)]">
            Join free.
            <br />
            Eat like family.
          </h2>
          <ul className="mt-7 space-y-3.5">
            {PERKS.map((perk) => (
              <li key={perk} className="flex gap-3 text-[var(--color-cream-dim)]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--color-orange)]" />
                <span className="leading-relaxed">{perk}</span>
              </li>
            ))}
          </ul>
          <div className="mt-9">
            <BookButton variant="outline" size="md" href="https://www.khushis.com/1947-club" withArrow>
              Join the 1947 Club
            </BookButton>
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="rounded-[var(--radius-card)] border border-[var(--color-line)] bg-[var(--color-panel-2)] p-8 text-center sm:p-10">
            <p className="font-display text-xl uppercase text-[var(--color-orange)]">Six Before Six</p>
            <p className="mx-auto mt-2 max-w-xs text-[0.88rem] text-[var(--color-cream-dim)]">
              Dine before 6pm, roll the die. A six, and the whole table&rsquo;s food is free.
              (Just a taste — the real roll happens in the room.)
            </p>
            <motion.div
              key={value}
              animate={reduce ? {} : { rotate: rolling ? [0, -8, 8, 0] : 0 }}
              transition={{ duration: 0.3 }}
              className="mt-7 flex justify-center"
            >
              <Die value={value} />
            </motion.div>
            <div className="mt-5 min-h-[1.5rem]">
              {won === true && <span className="font-display uppercase text-[var(--color-orange)]">A six! Dinner&rsquo;s on us.</span>}
              {won === false && <span className="text-[0.84rem] text-[var(--color-cream-faint)]">So close — your real roll is at the table.</span>}
            </div>
            <button
              onClick={roll}
              disabled={rolling}
              className="mt-4 min-h-[44px] rounded-full border border-[var(--color-line-strong)] px-7 font-[family-name:var(--font-body)] text-[0.78rem] uppercase tracking-[0.16em] text-[var(--color-cream)] transition-colors hover:bg-[var(--color-cream)] hover:text-[var(--color-ink)] disabled:opacity-50"
            >
              {rolling ? "Rolling…" : "Roll the die"}
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
