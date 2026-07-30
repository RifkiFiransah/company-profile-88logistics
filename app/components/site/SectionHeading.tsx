import { Reveal } from "./Reveal";

export function SectionHeading({
  title,
  subtitle,
  align = "center",
}: {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <h2 className="text-2xl font-extrabold uppercase tracking-wide text-primary sm:text-3xl">
        {title}
      </h2>
      <span
        className={`mt-3 block h-1 w-16 rounded-full bg-accent ${align === "center" ? "mx-auto" : ""}`}
      />
      {subtitle && (
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
