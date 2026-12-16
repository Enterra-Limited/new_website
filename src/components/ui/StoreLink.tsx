"use client";

import type { MouseEvent, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "unstyled";

const appStoreUrl = "https://apps.apple.com/ae/app/enterra/id6781597596";
const playStoreUrl = "https://play.google.com/store/apps/details?id=com.mobile.enterra.app&hl=en";

const variantClasses: Record<Exclude<Variant, "unstyled">, string> = {
  primary: "bg-accent text-white hover:bg-accent-dark shadow-sm shadow-accent/30",
  secondary: "bg-white text-brand-950 hover:bg-cream-100",
  ghost: "bg-white/10 text-white border border-white/25 hover:bg-white/20",
};

function getStoreUrl() {
  const userAgent = navigator.userAgent;
  const isIOS =
    /iPad|iPhone|iPod/i.test(userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  if (isIOS) return appStoreUrl;
  if (/Android/i.test(userAgent)) return playStoreUrl;
  return playStoreUrl;
}

export default function StoreLink({
  children,
  className = "",
  variant = "primary",
}: {
  children: ReactNode;
  className?: string;
  variant?: Variant;
}) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.location.assign(getStoreUrl());
  };

  const buttonClasses =
    variant === "unstyled" ? "" :
      `inline-flex items-center justify-center gap-2 rounded-lg px-6 py-4 text-sm font-semibold transition-colors duration-200 ${variantClasses[variant]}`;

  return (
    <a
      href={playStoreUrl}
      onClick={handleClick}
      className={`${buttonClasses} ${className}`}>
      {children}
    </a>
  );
}
