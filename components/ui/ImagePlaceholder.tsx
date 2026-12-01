type ImagePlaceholderProps = {
  label: string;
  className?: string;
};

/** Clearly marked stand-in until a real image is added. */
export default function ImagePlaceholder({ label, className = "" }: ImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`grid place-items-center overflow-hidden rounded-image border border-dashed border-border bg-surface px-4 text-center text-sm text-body ${className}`}
    >
      <span>{label}</span>
    </div>
  );
}
