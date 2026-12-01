import type { ReactNode } from "react";

type SectionHeadingProps = {
  id?: string;
  eyebrow?: string;
  children: ReactNode;
  level?: 1 | 2;
};

export default function SectionHeading({
  id,
  eyebrow,
  children,
  level = 2,
}: SectionHeadingProps) {
  const Heading = level === 1 ? "h1" : "h2";
  return (
    <div className="flex flex-col gap-2">
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
          {eyebrow}
        </p>
      )}
      <Heading
        id={id}
        className="text-section font-semibold text-heading"
      >
        {children}
      </Heading>
    </div>
  );
}
