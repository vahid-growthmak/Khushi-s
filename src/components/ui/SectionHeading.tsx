import { Reveal } from "@/components/ui/Reveal";

export function SectionHeading({
  label,
  title,
  center = false,
  className = "",
}: {
  label: string;
  title: React.ReactNode;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      <Reveal>
        <div className={`ornament ${center ? "" : "justify-start"}`}>
          {center && <span className="diamond" />}
          <span className="label !text-[var(--color-orange)]">{label}</span>
          <span className="diamond" />
        </div>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="mt-5 font-display text-[clamp(2rem,5vw,3.6rem)] uppercase leading-[0.95] text-[var(--color-cream)]">
          {title}
        </h2>
      </Reveal>
    </div>
  );
}
