import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { InnerHero } from "@/components/ui/InnerHero";
import { Reveal } from "@/components/ui/Reveal";
import { BookButton } from "@/components/ui/BookButton";
import { Pin, Clock, Phone, Instagram, Facebook, TikTok } from "@/components/icons";
import {
  ADDRESS_LINE,
  ADDRESS_CITY,
  HOURS,
  MAPS_URL,
  PHONE,
  PHONE_HREF,
  EMAIL,
  SOCIALS,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Visit — Khushi's | 59–61 Forrest Road, Edinburgh Old Town",
  description:
    "Find Khushi's at 59–61 Forrest Road in Edinburgh's Old Town. Opening hours, directions, phone and email — Scotland's oldest Indian restaurant, dine-in since 1947.",
};

const MAP_EMBED =
  "https://www.google.com/maps?q=Khushi%27s%2059-61%20Forrest%20Road%20Edinburgh%20EH1%202QP&output=embed";

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="main">
        <InnerHero
          word="Visit"
          label="Old Town, Edinburgh"
          img="/images/interior/table-banquette.webp"
          imgAlt="The warm interior of Khushi's, Edinburgh"
          footer={
            <BookButton variant="cream" size="md" className="w-full">
              Book a table
            </BookButton>
          }
        >
          <div className="ornament justify-start">
            <span className="label !text-[var(--color-orange)]">Find Us</span>
            <span className="diamond" />
          </div>
          <h2 className="mt-5 font-display text-[clamp(1.8rem,4vw,3rem)] uppercase leading-[0.95] text-[var(--color-cream)]">
            On Forrest Road,
            <br />
            in the Old Town.
          </h2>
          <p className="mt-4 max-w-md text-[var(--color-cream-dim)]">
            In the university quarter, steps from where Khushi&rsquo;s began in 1947. Dine-in
            only — everything cooked to order, best enjoyed in the room.
          </p>

          {/* Detail cards */}
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              {
                Icon: Pin,
                head: "Address",
                body: (
                  <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-cream)]">
                    {ADDRESS_LINE}
                    <span className="block text-[var(--color-cream-dim)]">{ADDRESS_CITY}</span>
                  </a>
                ),
              },
              {
                Icon: Clock,
                head: "Hours",
                body: (
                  <div className="space-y-1">
                    {HOURS.map((h) => (
                      <div key={h.day}>
                        <span className="block text-[var(--color-cream)]">{h.day}</span>
                        <span className="text-[var(--color-cream-dim)]">{h.time}</span>
                      </div>
                    ))}
                  </div>
                ),
              },
              {
                Icon: Phone,
                head: "Contact",
                body: (
                  <>
                    <a href={PHONE_HREF} className="block hover:text-[var(--color-cream)]">{PHONE}</a>
                    <a href={`mailto:${EMAIL}`} className="mt-1 block text-[var(--color-cream-dim)] hover:text-[var(--color-cream)]">{EMAIL}</a>
                  </>
                ),
              },
            ].map(({ Icon, head, body }) => (
              <Reveal key={head} className="card p-6">
                <Icon className="h-5 w-5 text-[var(--color-orange)]" aria-hidden />
                <h3 className="mt-3 label !text-[var(--color-tan)]">{head}</h3>
                <div className="mt-2 text-[0.9rem] text-[var(--color-cream)]">{body}</div>
              </Reveal>
            ))}
          </div>

          {/* Map */}
          <Reveal className="mt-3 overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-line)]">
            <iframe
              title="Map to Khushi's, 59–61 Forrest Road, Edinburgh"
              src={MAP_EMBED}
              width="100%"
              height="360"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full grayscale-[0.3] [color-scheme:light]"
            />
          </Reveal>

          {/* Socials */}
          <Reveal className="card mt-3 flex flex-col items-center justify-between gap-5 p-7 sm:flex-row">
            <p className="font-display text-lg uppercase text-[var(--color-cream)]">Follow along</p>
            <div className="flex gap-3">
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
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-line)] text-[var(--color-cream-dim)] transition-colors hover:border-[var(--color-cream)] hover:text-[var(--color-cream)]"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </Reveal>
        </InnerHero>
        <div className="h-20" />
      </main>
      <Footer />
    </>
  );
}
