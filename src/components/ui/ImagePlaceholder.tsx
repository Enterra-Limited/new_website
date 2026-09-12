import { HiOutlinePhoto } from "react-icons/hi2";

/**
 * Stand-in visual used wherever a real photo/screenshot will eventually go.
 * Swap out for a real `next/image` once the actual asset is available —
 * every usage keeps the same className so layout won't shift.
 */
export default function ImagePlaceholder({
  label,
  className = "",
  tone = "light",
}: {
  label?: string;
  className?: string;
  tone?: "light" | "dark";
}) {
  const isDark = tone === "dark";

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${
        isDark
          ? "bg-gradient-to-br from-white/10 to-white/5"
          : "bg-gradient-to-br from-brand-900/10 via-brand-800/5 to-accent/10"
      } ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(51,178,142,0.35),transparent_60%)]" />
      <div
        className={`relative flex flex-col items-center gap-2 px-4 text-center ${
          isDark ? "text-white/50" : "text-brand-900/40"
        }`}
      >
        <HiOutlinePhoto size={28} />
        {label && (
          <span className="text-[11px] font-medium uppercase tracking-wide">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
