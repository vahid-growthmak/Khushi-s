import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { BookButton } from "@/components/ui/BookButton";
import { VOUCHERS, EMAIL } from "@/lib/site";

export function GatherGift() {
  return (
    <section id="occasions" aria-labelledby="gather-heading" className="shell py-4">
      <h2 id="gather-heading" className="sr-only">
        Gather your people, and give a little happiness
      </h2>
      <div className="grid gap-3 lg:grid-cols-2">
        {/* Occasions */}
        <Reveal className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-line)] p-8 sm:p-10">
          <Image
            src="/images/interior/table-banquette.webp"
            alt="A large table laid for a group at Khushi's"
            fill
            sizes="(min-width:1024px) 48vw, 100vw"
            className="object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)] via-[var(--color-ink)]/50 to-transparent" />
          <div className="relative">
            <div className="ornament justify-start">
              <span className="label !text-[var(--color-tan)]">Gather Your People</span>
              <span className="diamond" />
            </div>
            <h3 className="mt-4 font-display text-[clamp(1.7rem,3.5vw,2.6rem)] uppercase leading-[0.95] text-[var(--color-cream)]">
              The best nights are shared.
            </h3>
            <p className="mt-3 max-w-md text-[var(--color-cream-dim)]">
              Birthdays, family meals, societies and work dinners — group set menus and
              platters, dietary needs handled, in the heart of the Old Town.
            </p>
            <div className="mt-7">
              <BookButton
                variant="cream"
                size="md"
                href={`mailto:${EMAIL}?subject=Group%20%26%20private%20enquiry`}
                external={false}
              >
                Enquire about a group
              </BookButton>
            </div>
          </div>
        </Reveal>

        {/* Gift vouchers */}
        <Reveal delay={0.08} id="vouchers" className="card flex flex-col justify-between p-8 sm:p-10">
          <div>
            <div className="ornament justify-start">
              <span className="label !text-[var(--color-orange)]">Gift Vouchers</span>
              <span className="diamond" />
            </div>
            <h3 className="mt-4 font-display text-[clamp(1.7rem,3.5vw,2.6rem)] uppercase leading-[0.95] text-[var(--color-cream)]">
              Give a little happiness.
            </h3>
            <p className="mt-3 max-w-md text-[var(--color-cream-dim)]">
              Khushi&rsquo;s means happiness — so it makes rather a good gift. Physical cards
              or e-gift, redeemable across an unhurried evening.
            </p>
          </div>
          <div className="mt-8">
            <div className="grid grid-cols-3 gap-3">
              {VOUCHERS.map((v) => (
                <div
                  key={v}
                  className="flex items-center justify-center rounded-xl border border-[var(--color-line-strong)] py-5 font-display text-2xl text-[var(--color-cream)]"
                >
                  £{v}
                </div>
              ))}
            </div>
            <BookButton variant="orange" size="md" href="https://www.khushis.com/gift-vouchers" className="mt-4 w-full">
              Buy a gift voucher
            </BookButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
