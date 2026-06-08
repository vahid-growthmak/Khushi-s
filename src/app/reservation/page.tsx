import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { InnerHero } from "@/components/ui/InnerHero";
import { Reveal } from "@/components/ui/Reveal";
import { BookButton } from "@/components/ui/BookButton";
import { Pin, Clock, Phone } from "@/components/icons";
import {
  ADDRESS_LINE,
  ADDRESS_CITY,
  HOURS,
  MAPS_URL,
  PHONE,
  PHONE_HREF,
  EMAIL,
  FAQ,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Reservations — Khushi's | Book a Table in Edinburgh's Old Town",
  description:
    "Book a table at Khushi's, Scotland's oldest Indian restaurant, on Forrest Road in Edinburgh's Old Town. Reservations via SevenRooms, group and private dining welcome.",
};

export default function ReservationPage() {
  return (
    <>
      <Header />
      <main id="main">
        <InnerHero
          word="Reserve"
          label="Come hungry, leave happy"
          img="/images/interior/table-banquette.webp"
          imgAlt="A laid table at Khushi's, ready for guests"
        >
          {/* Primary booking */}
          <Reveal className="card p-8 sm:p-10">
            <div className="ornament justify-start">
              <span className="label !text-[var(--color-orange)]">Book Online</span>
              <span className="diamond" />
            </div>
            <h2 className="mt-5 font-display text-[clamp(1.8rem,4vw,2.8rem)] uppercase leading-[0.95] text-[var(--color-cream)]">
              Your table&rsquo;s a minute away.
            </h2>
            <p className="mt-4 max-w-md text-[var(--color-cream-dim)]">
              Reservations run through SevenRooms — pick your date, time and party size, and
              you&rsquo;re set. Tell us about any dietary needs in the notes and we&rsquo;ll
              look after the whole table.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <BookButton variant="cream" size="lg">Book via SevenRooms</BookButton>
              <BookButton variant="outline" size="lg" href={PHONE_HREF} external={false} withArrow={false}>
                Call {PHONE}
              </BookButton>
            </div>
          </Reveal>

          {/* Details */}
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {[
              {
                Icon: Pin,
                head: "Find us",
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
                head: "Talk to us",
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

          {/* Groups */}
          <Reveal className="card mt-3 p-8">
            <h3 className="font-display text-xl uppercase text-[var(--color-cream)]">Groups &amp; private dining</h3>
            <p className="mt-3 max-w-md text-[var(--color-cream-dim)]">
              Birthdays, societies, work dinners and private occasions — we love a big table.
              Group set menus and platters, dietary needs handled, in the heart of the Old Town.
            </p>
            <div className="mt-6">
              <BookButton variant="orange" size="md" href={`mailto:${EMAIL}?subject=Group%20%26%20private%20enquiry`} external={false}>
                Enquire about a group
              </BookButton>
            </div>
          </Reveal>

          {/* FAQ */}
          <div className="mt-12">
            <div className="ornament">
              <span className="diamond" />
              <h2 className="font-display text-xl uppercase tracking-[0.1em] text-[var(--color-cream)]">Good to know</h2>
              <span className="diamond" />
            </div>
            <div className="mt-6 space-y-3">
              {FAQ.map((f, i) => (
                <Reveal as="div" key={i} delay={i * 0.05}>
                  <details className="card group p-6 [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-lg uppercase text-[var(--color-cream)]">
                      {f.q}
                      <span className="shrink-0 text-[var(--color-orange)] transition-transform duration-300 group-open:rotate-45">＋</span>
                    </summary>
                    <p className="mt-3 text-[0.92rem] leading-relaxed text-[var(--color-cream-dim)]">{f.a}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </InnerHero>
        <div className="h-20" />
      </main>
      <Footer />
    </>
  );
}
