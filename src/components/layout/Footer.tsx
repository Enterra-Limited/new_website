import { FaXTwitter, FaLinkedinIn, FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";
import Container from "@/components/ui/Container";
import Logo from "../ui/Logo";

const navLinks = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Blog", href: "#blog" },
  { label: "Contact Us", href: "#contact" },
];

const contactDetails = [
  { label: "(302) 251-1656", href: "tel:+13022511656" },
  { label: "09161222817", href: "tel:+2349161222817" },
  { label: "hello@enterra.ng", href: "mailto:hello@enterra.ng" },
];

const locations = [
  "1207 Delaware Ave #3208, Wilmington, DE 19806",
  "22 Glover Road, Ikoyi, Lagos, Nigeria",
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Cookies Policy", href: "/cookies-policy" },
];

const socialLinks = [
  { label: "X", href: "https://x.com/enterra_hq", icon: FaXTwitter },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/enterra-hq", icon: FaLinkedinIn },
  { label: "Facebook", href: "https://www.facebook.com/p/Enterra-HQ-61594603070574/", icon: FaFacebookF },
  { label: "Instagram", href: "https://www.instagram.com/enterra_hq", icon: FaInstagram },
  { label: "TikTok", href: "https://www.tiktok.com/@enterra_hq", icon: FaTiktok },
];

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-sm font-semibold text-white">{title}</h3>
      <div className="flex flex-col gap-2 text-sm text-white/60">{children}</div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-950">
      {/* Dotted texture, top-left */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 h-48 w-48 opacity-40 sm:h-64 sm:w-64"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
          maskImage: "radial-gradient(circle at top left, black 0%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(circle at top left, black 0%, transparent 75%)",
        }}
      />
      {/* Outline circle, bottom-right */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-48 -right-48 hidden h-105 w-105 rounded-full border border-white/10 sm:block lg:h-[520px] lg:w-[520px]"
      />

      <Container className="relative flex flex-col gap-16 pb-10 pt-16 sm:pt-20">
        <div className="flex flex-col justify-between gap-14 lg:flex-row lg:gap-24">
          {/* Brand */}
          <div className="flex max-w-sm flex-col gap-6">
            <Logo />
            <p className="text-sm leading-relaxed text-white/70">
              Spend in naira from the moment you land. Enterra is a Naira card and app built for
              travellers, diaspora and others coming into Nigeria who want a simpler way to use
              their money while they are here.
            </p>
            <a
              href="#about"
              className="w-fit text-sm text-white underline underline-offset-4 transition hover:text-white/80">
              More about us
            </a>
          </div>

          {/* Nav + info columns */}
          <div className="flex flex-1 flex-col gap-14">
            <nav className="flex flex-wrap items-center gap-x-8 gap-y-3 lg:justify-end">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-white/70 transition hover:text-white">
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-col gap-10 sm:flex-row sm:justify-end sm:gap-16 lg:gap-20">
              <div className="flex flex-col gap-10 sm:flex-row sm:gap-16 lg:gap-20">
                <FooterColumn title="Contact Us">
                  {contactDetails.map((detail) => (
                    <a
                      key={detail.label}
                      href={detail.href}
                      className="transition hover:text-white">
                      {detail.label}
                    </a>
                  ))}
                </FooterColumn>

                <FooterColumn title="Location">
                  {locations.map((location) => (
                    <p
                      key={location}
                      className="leading-relaxed">
                      {location}
                    </p>
                  ))}
                </FooterColumn>
              </div>

              <div className="sm:flex sm:h-full sm:flex-col sm:justify-end">
                <FooterColumn title="Legal">
                  {legalLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="transition hover:text-white">
                      {link.label}
                    </a>
                  ))}
                </FooterColumn>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col-reverse items-center gap-6 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-3">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:bg-white hover:text-brand-950">
                <Icon size={16} />
              </a>
            ))}
          </div>
          <p className="text-center text-sm text-white/50 sm:text-left">
            © {new Date().getFullYear()} Enterra Limited. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
