import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaXTwitter,
} from "react-icons/fa6";
import Container from "@/components/ui/Container";
import {
  contactInfo,
  locations,
  navLinks,
  siteConfig,
  socialLinks,
} from "@/lib/site-data";

const socialIcons: Record<string, typeof FaXTwitter> = {
  X: FaXTwitter,
  LinkedIn: FaLinkedinIn,
  Facebook: FaFacebookF,
  Instagram: FaInstagram,
  TikTok: FaTiktok,
};

export default function Footer() {
  return (
    <footer id="contact" className="bg-brand-950 text-white/70">
      <Container className="py-16 lg:py-20">
        <div className="flex flex-col justify-between gap-12 lg:flex-row">
          <div className="max-w-sm">
            <Image
              src="/white-logo.svg"
              alt={siteConfig.name}
              width={113}
              height={28}
              className="h-7 w-auto"
            />
            <p className="mt-5 text-sm leading-relaxed text-white/60">
              Spend like a local from the minute you arrive. A Naira card you
              fund in foreign currency, built for travellers and the diaspora
              coming to Nigeria.
            </p>
            <Link
              href="#"
              className="mt-4 inline-block text-sm font-medium text-white underline underline-offset-4 decoration-white/40 hover:decoration-white"
            >
              More about us
            </Link>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3 lg:justify-end">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-white/70 transition hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:ml-auto lg:max-w-xl lg:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold text-white">Contact Us</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/60">
              {contactInfo.phones.map((phone) => (
                <li key={phone}>{phone}</li>
              ))}
              <li>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="transition hover:text-white"
                >
                  {contactInfo.email}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">Location</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              {locations.map((location) => (
                <li key={location.title}>{location.address}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-center gap-6 border-t border-white/10 pt-8 sm:flex-row sm:justify-between">
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.label];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-accent hover:text-brand-950"
                  >
                    {Icon && <Icon size={14} />}
                  </a>
                );
              })}
            </div>
            <p className="text-xs text-white/50">
              © {new Date().getFullYear()} {siteConfig.name} Limited. All
              rights reserved.
            </p>
          </div>

          <div className="text-center sm:text-right">
            <h3 className="text-sm font-semibold text-white">Legal</h3>
            <Link
              href="#"
              className="mt-1 block text-xs text-white/50 transition hover:text-white"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
