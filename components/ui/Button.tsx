import { ArrowRight } from "lucide-react";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type ButtonVariant = "primary" | "secondary";

type CommonProps = {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const base =
  "group inline-flex min-h-12 items-center gap-3 rounded-pill py-2 pl-6 pr-2 text-base font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary text-on-primary hover:bg-primary-hover",
  secondary:
    "bg-surface text-heading border border-border hover:border-primary",
};

const iconCircles: Record<ButtonVariant, string> = {
  primary: "bg-on-primary text-primary",
  secondary: "bg-primary text-on-primary",
};

export default function Button(props: ButtonProps) {
  const { variant = "primary", className = "", children, ...rest } = props;
  const classes = `${base} ${variants[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      <span
        aria-hidden="true"
        className={`grid size-8 shrink-0 place-items-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 ${iconCircles[variant]}`}
      >
        <ArrowRight size={18} strokeWidth={2.25} />
      </span>
    </>
  );

  if (typeof rest.href === "string") {
    const { href, external, ...anchorRest } = rest;
    const externalProps = external
      ? { target: "_blank", rel: "noopener noreferrer" }
      : {};
    return (
      <a href={href} className={classes} {...externalProps} {...anchorRest}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}
