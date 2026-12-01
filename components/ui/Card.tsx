import type { ElementType, ReactNode } from "react";

type CardProps = {
  as?: ElementType;
  className?: string;
  /** Set to false when the card content manages its own padding (e.g. full-bleed images). */
  padded?: boolean;
  children: ReactNode;
};

export default function Card({
  as: Tag = "div",
  className = "",
  padded = true,
  children,
}: CardProps) {
  const padding = padded ? "p-5 md:p-6" : "";
  return (
    <Tag
      className={`rounded-card border border-border bg-surface shadow-card transition-transform duration-300 motion-safe:hover:-translate-y-1 ${padding} ${className}`}
    >
      {children}
    </Tag>
  );
}
