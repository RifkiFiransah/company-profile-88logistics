"use client";

import { cn } from "@/lib/utils";
import { useReveal } from "@/hooks/use-reveal";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  from?: "up" | "left" | "right";
  className?: string;
  as?: React.ElementType;
}

export function Reveal({
  children,
  delay = 0,
  from = "up",
  className,
  as: Component = "div",
}: RevealProps) {
  const { ref, visible } = useReveal();

  const variants = {
    up: "reveal",
    left: "reveal-left",
    right: "reveal-right",
  };

  return (
    <Component
      ref={ref}
      className={cn(variants[from], className, visible && "is-visible")}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Component>
  );
}
