export default function CategoryTag({ label, className }: { label: string; className?: string }) {
  return (
    <span
      className={`inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-accent-dark ${className ?? ""}`}>
      <span className="h-1.5 w-1.5 shrink-0 rounded-sm bg-current" />
      {label}
    </span>
  );
}
