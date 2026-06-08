import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { BookButton } from "@/components/ui/BookButton";
import { Pin, Clock, Phone } from "@/components/icons";
import { ADDRESS_LINE, ADDRESS_CITY, HOURS, MAPS_URL, PHONE, PHONE_HREF } from "@/lib/site";

export function Reservation() {
  return (
    <section id="visit" aria-labelledby="reserve-heading" className="shell py-4">
      <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-line)]">
        {/* backdrop */}
        <Image
          src="/images/interior/dining-room.webp"
          alt=""
          fill
          sizes="100vw"
          aria-hidden
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-ink)]/80 to-[var(--color-ink)]" />

        <div className="relative px-6 py-16 sm:px-10 sm:py-20">
          <Reveal className="mx-auto max-w-2xl text-center">
            <div className="ornament">
              <span className="diamond" />
              <span className="label !text-[var(--color-tan)]">Come Hungry, Leave Happy</span>
              <span className="diamond" />
            </div>
            <h2 id="reserve-heading" className="mt-5 font-display text-[clamp(2.4rem,6vw,4.5rem)] uppercase leading-[0.9] text-[var(--color-cream)]">
              Your table&rsquo;s waiting
              <br />
              on Forrest Road.
            </h2>
            <div className="mt-9 flex justify-center">
              <BookButton size="lg" variant="cream">Reserve a table</BookButton>
            </div>
            <p className="mt-4 text-[0.82rem] text-[var(--color-cream-faint)]">
              Booking takes a minute via SevenRooms · or call{" "}
              <a href={PHONE_HREF} className="text-[var(--color-cream-dim)] underline underline-offset-4 hover:text-[var(--color-cream)]">
                {PHONE}
              </a>
            </p>
          </Reveal>

          {/* Details */}
          <div className="mx-auto mt-14 grid max-w-3xl gap-3 sm:grid-cols-3">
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
                    <span className="mt-1 block text-[var(--color-cream-dim)]">Dine-in only · no delivery</span>
                  </>
                ),
              },
            ].map(({ Icon, head, body }) => (
              <Reveal key={head} className="card bg-[var(--color-panel)]/70 p-6 backdrop-blur-sm">
                <Icon className="h-5 w-5 text-[var(--color-orange)]" aria-hidden />
                <h3 className="mt-3 label !text-[var(--color-tan)]">{head}</h3>
                <div className="mt-2 text-[0.9rem] text-[var(--color-cream)]">{body}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
