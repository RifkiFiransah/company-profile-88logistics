import { cn } from "@/lib/utils";

type Props = {
  /** How loud the moving geometry is. */
  variant?: "hero" | "section" | "dark" | "test";
  className?: string;
};

/**
 * Purely decorative animated geometry layer.
 * CSS transform/opacity only, so it stays GPU-friendly, and it fully
 * stops when the user prefers reduced motion.
 */
export function GeometricBackground({ variant = "section", className }: Props) {
  const dark = variant === "dark";
  const hero = variant === "hero";
  const test = variant === "test";

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div
        className={cn(
          "geo-grid absolute inset-0 animate-grid-pan",
          dark ? "opacity-25 invert" : test ? "opacity-70" : "opacity-40",
        )}
        style={{
          maskImage: "radial-gradient(120% 90% at 50% 20%, black 0%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(120% 90% at 50% 20%, black 0%, transparent 75%)",
        }}
      />

      {hero && (
        <div className="absolute -left-24 top-[-10%] h-104 w-104 animate-drift rounded-full bg-primary/20 blur-3xl" />
      )}
      <div
        className="absolute -right-20 top-1/3 h-88 w-88 animate-drift rounded-full bg-accent/20 blur-3xl"
        style={{ animationDelay: "-8s", animationDuration: "31s" }}
      />
      {hero && (
        <>
          <div
            className="absolute bottom-[-18%] left-1/3 h-80 w-80 animate-drift rounded-full bg-primary/15 blur-3xl"
            style={{ animationDelay: "-15s" }}
          />
        </>
      )}

      {test && (
        <div
          className="absolute top-[-18%] left-1/3 h-80 w-80 animate-drift rounded-full bg-primary/15 blur-3xl"
          style={{ animationDelay: "-15s" }}
        />
      )}

      {/* Floating geometry */}
      <svg
        className="absolute left-[8%] top-[15%] h-24 w-24 animate-float-slow text-primary/30"
        viewBox="0 0 100 100"
        fill="none"
      >
        <polygon points="50,4 93,27 93,73 50,96 7,73 7,27" stroke="currentColor" strokeWidth="3" />
      </svg>
      <svg
        className="absolute right-[12%] top-[20%] h-20 w-20 animate-float-mid text-accent/40"
        viewBox="0 0 100 100"
        fill="none"
      >
        <rect x="12" y="12" width="76" height="76" rx="16" stroke="currentColor" strokeWidth="4" />
      </svg>
      <svg
        className="absolute bottom-[20%] left-[20%] h-28 w-28 animate-spin-slow text-primary/20"
        viewBox="0 0 100 100"
        fill="none"
      >
        <circle
          cx="50"
          cy="50"
          r="44"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="8 10"
        />
      </svg>
    </div>
  );
}
