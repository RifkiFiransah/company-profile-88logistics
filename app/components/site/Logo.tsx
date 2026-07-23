"use client";
const logo88 = "/img/logos/user.png";

export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const textColor = variant === "light" ? "text-white" : "text-primary-dark";
  const subColor = variant === "light" ? "text-white/70" : "text-primary-dark";
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex h-11 w-11 items-center justify-center">
        {/* <div className="absolute inset-0 rounded-full bg-primary" /> */}
        {/* <div className="absolute inset-1 rounded-full border-2 border-accent" /> */}
        {/* <span className="relative font-heading text-lg font-extrabold text-white">88</span> */}
        <img
          src={logo88}
          alt="Logo PT. Delapan Delapan Logistics"
          width={44}
          height={44}
          // className="h-11 w-11 rounded-full object-cover"
        />
      </div>
      <div className="leading-tight">
        <div
          className={`font-heading text-sm font-extrabold tracking-tight ${textColor}`}
          style={{ color: variant === "light" ? "#e84f27" : "#e84f27" }}
        >
          PT. DELAPAN DELAPAN
        </div>
        <div className={`text-[11px] font-bold tracking-[0.2em] ${subColor}`}>LOGISTICS</div>
      </div>
    </div>
  );
}
