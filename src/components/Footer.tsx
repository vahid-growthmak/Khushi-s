import {
  NAV,
  SOCIALS,
  ADDRESS_LINE,
  ADDRESS_CITY,
  EMAIL,
  PHONE,
  PHONE_HREF,
  MAPS_URL,
} from "@/lib/site";
import { Instagram, Facebook, TikTok } from "@/components/icons";

export function Footer() {
  return (
    <footer className="shell pb-8 pt-4">
      <div className="card px-8 py-12 sm:px-12">
        <div className="grid gap-10 border-b border-[var(--color-line)] pb-10 md:grid-cols-[1.6fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <p className="font-display text-3xl uppercase tracking-[0.1em] text-[var(--color-cream)]">
              Khushi&rsquo;s
            </p>
            <p className="mt-4 max-w-xs font-display text-lg text-[var(--color-cream)]">
              Khushi&rsquo;s = happiness.
            </p>
            <p className="mt-1 max-w-xs text-[0.9rem] text-[var(--color-cream-dim)]">
              Come hungry, leave happy — Scotland&rsquo;s oldest Indian restaurant, since 1947.
            </p>
            <div className="mt-6 flex gap-3">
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
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-line)] text-[var(--color-cream-dim)] transition-colors hover:border-[var(--color-cream)] hover:text-[var(--color-cream)]"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Footer">
            <h3 className="label !text-[var(--color-orange)]">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-[0.92rem]">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-[var(--color-cream-dim)] transition-colors hover:text-[var(--color-cream)]">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Visit */}
          <div>
            <h3 className="label !text-[var(--color-orange)]">Visit</h3>
            <address className="mt-4 space-y-2.5 not-italic text-[0.92rem] text-[var(--color-cream-dim)]">
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="block transition-colors hover:text-[var(--color-cream)]">
                {ADDRESS_LINE}, {ADDRESS_CITY}
              </a>
              <a href={PHONE_HREF} className="block transition-colors hover:text-[var(--color-cream)]">{PHONE}</a>
              <a href={`mailto:${EMAIL}`} className="block transition-colors hover:text-[var(--color-cream)]">{EMAIL}</a>
            </address>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-6 text-[0.76rem] text-[var(--color-cream-faint)] sm:flex-row">
          <p>© {new Date().getFullYear()} Khushi&rsquo;s Edinburgh.</p>
          <p className="flex gap-5">
            <a href="#" className="hover:text-[var(--color-cream-dim)]">Privacy</a>
            <a href="#" className="hover:text-[var(--color-cream-dim)]">Terms</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
