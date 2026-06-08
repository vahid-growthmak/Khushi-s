import { ArrowUpRight } from "@/components/icons";
import { BOOKING_URL } from "@/lib/site";

type Variant = "cream" | "outline" | "orange";
type Size = "sm" | "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2.5 rounded-full font-[family-name:var(--font-body)] font-medium tracking-[0.06em] transition-[background,color,transform,border-color] duration-300 ease-[var(--ease-warm)] whitespace-nowrap";

const sizes: Record<Size, string> = {
  sm: "min-h-[42px] px-5 text-[0.78rem] uppercase",
  md: "min-h-[48px] px-7 text-[0.82rem] uppercase",
  lg: "min-h-[56px] px-9 text-[0.9rem] uppercase",
};

const variants: Record<Variant, string> = {
  cream:
    "bg-[var(--color-cream)] text-[var(--color-ink)] hover:bg-white hover:-translate-y-0.5",
  outline:
    "border border-[var(--color-line-strong)] text-[var(--color-cream)] hover:border-[var(--color-cream)] hover:bg-[var(--color-cream)]/5",
  orange:
    "bg-[var(--color-cta)] text-[var(--color-cream)] hover:bg-[var(--color-orange)] hover:-translate-y-0.5",
};

export function BookButton({
  children = "Book a table",
  variant = "cream",
  size = "md",
  className = "",
  href = BOOKING_URL,
  external = true,
  withArrow = true,
}: {
  children?: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  href?: string;
  external?: boolean;
  withArrow?: boolean;
}) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  const arrow = withArrow ? (
    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-[var(--ease-warm)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
  ) : null;
  const rel = external ? "noopener noreferrer" : undefined;
  const target = external ? "_blank" : undefined;
  return (
    <a href={href} target={target} rel={rel} className={cls}>
      {children}
      {arrow}
    </a>
  );
}
