import Link from "next/link";
import { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-accent text-brand-950 hover:bg-accent-dark hover:text-white shadow-sm shadow-accent/30",
  secondary:
    "bg-white text-brand-950 hover:bg-cream-100",
  ghost:
    "bg-white/10 text-white border border-white/25 hover:bg-white/20",
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
  icon,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-200 ${variantClasses[variant]} ${className}`}
    >
      {icon}
      {children}
    </Link>
  );
}
