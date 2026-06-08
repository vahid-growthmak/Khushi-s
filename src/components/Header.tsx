"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { NAV } from "@/lib/site";
import { BookButton } from "@/components/ui/BookButton";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="shell pt-3 sm:pt-4">
        <div className="flex items-center justify-between gap-3 rounded-full border border-[var(--color-line)] bg-[var(--color-ink)]/80 px-3 py-2.5 backdrop-blur-xl sm:px-4">
          {/* Left: menu toggle + wordmark */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full border border-[var(--color-line)] transition-colors hover:bg-[var(--color-panel-2)]"
            >
              <span className={`h-px w-4 bg-[var(--color-cream)] transition-all duration-300 ${open ? "translate-y-[6px] rotate-45" : ""}`} />
              <span className={`h-px w-4 bg-[var(--color-cream)] transition-all duration-300 ${open ? "opacity-0" : ""}`} />
              <span className={`h-px w-4 bg-[var(--color-cream)] transition-all duration-300 ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
            </button>
            <Link href="/" className="font-display text-[1.45rem] uppercase tracking-[0.12em] text-[var(--color-cream)]">
              Khushi&rsquo;s
            </Link>
          </div>

          {/* Center: desktop nav */}
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="label text-[0.68rem] text-[var(--color-cream-dim)] transition-colors hover:text-[var(--color-cream)]"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          {/* Right: CTA */}
          <BookButton size="sm" variant="outline" withArrow={false} className="!tracking-[0.16em]">
            Book a table
          </BookButton>
        </div>
      </div>

      {/* Fullscreen overlay menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 bg-[var(--color-ink)]/97 backdrop-blur-xl"
          >
            <nav className="shell flex h-full flex-col justify-center gap-1 pt-20">
              {NAV.map((n, i) => (
                <motion.a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.07 * i + 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex items-baseline justify-between border-b border-[var(--color-line)] py-5"
                >
                  <span className="font-display text-[clamp(2rem,7vw,3.5rem)] uppercase text-[var(--color-cream)] transition-colors group-hover:text-[var(--color-orange)]">
                    {n.label}
                  </span>
                  <span className="label hidden text-[var(--color-cream-faint)] sm:block">0{i + 1}</span>
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.07 * NAV.length + 0.15 }}
                className="mt-10"
              >
                <BookButton size="lg" variant="cream" className="w-full sm:w-auto">
                  Book a table
                </BookButton>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
