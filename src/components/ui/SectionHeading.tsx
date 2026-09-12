interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={`flex flex-col gap-4 ${isCenter ? "items-center text-center" : "items-start text-left"} ${className}`}
    >
      <span
        className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] ${
          isDark ? "text-white/80" : "text-accent-dark"
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-sm bg-accent" />
        {eyebrow}
      </span>
      <h2
        className={`max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-[2.75rem] ${
          isDark ? "text-white" : "text-brand-950"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`max-w-md text-base leading-relaxed ${
            isDark ? "text-white/70" : "text-gray-600"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
