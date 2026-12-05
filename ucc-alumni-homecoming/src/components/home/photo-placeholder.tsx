type PhotoPlaceholderProps = {
  /** Describes the photo that will go here, e.g. "Campus gate". */
  label: string;
  /** Adds the green brand overlay used on the intro and call-to-action photos. */
  tint?: "green";
  /** Sizing and layout classes from the parent (e.g. aspect ratio, height). */
  className?: string;
};

export default function PhotoPlaceholder({
  label,
  tint,
  className = "",
}: PhotoPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`Photo placeholder: ${label}`}
      className={`relative overflow-hidden bg-gradient-to-br from-brand-charcoal to-brand-ink ${className}`}
    >
      {tint === "green" && (
        <div aria-hidden="true" className="absolute inset-0 bg-brand-green/70" />
      )}

      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center p-4 text-center text-sm font-medium uppercase tracking-widest text-brand-light/80"
      >
        {label}
      </span>
    </div>
  );
}
