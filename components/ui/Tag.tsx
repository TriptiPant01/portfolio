import type { ReactNode } from "react";

type TagProps = {
  className?: string;
  children: ReactNode;
};

export default function Tag({ className = "", children }: TagProps) {
  return (
    <span
      className={`inline-flex max-w-full items-center rounded-pill border border-border px-3 py-1 text-sm font-medium text-body ${className}`}
    >
      {children}
    </span>
  );
}
