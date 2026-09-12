import { HiArrowUpRight, HiCheckBadge } from "react-icons/hi2";

export default function TransactionCard({
  title = "Spa Session payment",
  subtitle = "Transfer",
  amount = "-₦145,000.00",
  className = "",
}: {
  title?: string;
  subtitle?: string;
  amount?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative flex w-64 items-center gap-3 rounded-2xl bg-white p-4 shadow-xl shadow-brand-950/20 ${className}`}
    >
      <HiCheckBadge className="absolute -right-2 -top-2 h-6 w-6 text-accent" />
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-950/5 text-brand-950">
        <HiArrowUpRight size={18} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-brand-950">
          {title}
        </span>
        <span className="block text-xs text-gray-500">{subtitle}</span>
      </span>
      <span className="shrink-0 text-sm font-semibold text-red-500">
        {amount}
      </span>
    </div>
  );
}
