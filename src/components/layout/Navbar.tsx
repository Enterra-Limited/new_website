"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import { navLinks } from "@/lib/site-data";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || menuOpen;
  // The privacy policy page has a light background at the top (no dark
  // hero behind the nav), so the logo starts black there and switches to
  // white once the header gets its solid dark background.
  const isLightAtTop = ["/privacy-policy", "/blog"].includes(pathname);
  const logoVariant = isLightAtTop && !solid ? "black" : "white";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "bg-brand-950/95 shadow-lg shadow-black/10 backdrop-blur" : "bg-transparent"
      }`}>
      <Container>
        {/* Nav */}
        <div className="flex items-center justify-between py-6">
          <Logo variant={logoVariant} />

          <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-1.5 backdrop-blur md:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="rounded-full px-4 py-1.5 text-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <Button
                href="#get-app"
                variant="primary">
                Get Your Card
              </Button>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-white md:hidden">
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute inset-x-0 top-0 h-px bg-white transition-transform ${
                    menuOpen ? "translate-y-1.5 rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute inset-x-0 bottom-0 h-px bg-white transition-transform ${
                    menuOpen ? "-translate-y-1.5 -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="mb-4 flex flex-col gap-1 rounded-xl border border-white/10 bg-brand-950/95 p-3 backdrop-blur md:hidden">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white">
                {link.label}
              </a>
            ))}
            <Button
              href="#get-app"
              variant="primary"
              className="mt-2">
              Get Your Card
            </Button>
          </div>
        )}
      </Container>
    </header>
  );
}
