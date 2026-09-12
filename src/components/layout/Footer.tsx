// import Image from "next/image";
// import Link from "next/link";
// import {
//   FaFacebookF,
//   FaInstagram,
//   FaLinkedinIn,
//   FaTiktok,
//   FaXTwitter,
// } from "react-icons/fa6";
// import Container from "@/components/ui/Container";
// import {
//   contactInfo,
//   locations,
//   navLinks,
//   siteConfig,
//   socialLinks,
// } from "@/lib/site-data";

// const socialIcons: Record<string, typeof FaXTwitter> = {
//   X: FaXTwitter,
//   LinkedIn: FaLinkedinIn,
//   Facebook: FaFacebookF,
//   Instagram: FaInstagram,
//   TikTok: FaTiktok,
// };

// export default function Footer() {
//   return (
//     <footer id="contact" className="bg-brand-950 text-white/70">
//       <Container className="py-16 lg:py-20">
//         <div className="flex flex-col justify-between gap-12 lg:flex-row">
//           <div className="max-w-sm">
//             <Image
//               src="/white-logo.svg"
//               alt={siteConfig.name}
//               width={113}
//               height={28}
//               className="h-7 w-auto"
//             />
//             <p className="mt-5 text-sm leading-relaxed text-white/60">
//               Spend like a local from the minute you arrive. A Naira card you
//               fund in foreign currency, built for travellers and the diaspora
//               coming to Nigeria.
//             </p>
//             <Link
//               href="#"
//               className="mt-4 inline-block text-sm font-medium text-white underline underline-offset-4 decoration-white/40 hover:decoration-white"
//             >
//               More about us
//             </Link>
//           </div>

//           <nav className="flex flex-wrap gap-x-8 gap-y-3 lg:justify-end">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.label}
//                 href={link.href}
//                 className="text-sm font-medium text-white/70 transition hover:text-white"
//               >
//                 {link.label}
//               </Link>
//             ))}
//           </nav>
//         </div>

//         <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:ml-auto lg:max-w-xl lg:grid-cols-2">
//           <div>
//             <h3 className="text-sm font-semibold text-white">Contact Us</h3>
//             <ul className="mt-4 space-y-2 text-sm text-white/60">
//               {contactInfo.phones.map((phone) => (
//                 <li key={phone}>{phone}</li>
//               ))}
//               <li>
//                 <a
//                   href={`mailto:${contactInfo.email}`}
//                   className="transition hover:text-white"
//                 >
//                   {contactInfo.email}
//                 </a>
//               </li>
//             </ul>
//           </div>
//           <div>
//             <h3 className="text-sm font-semibold text-white">Location</h3>
//             <ul className="mt-4 space-y-3 text-sm text-white/60">
//               {locations.map((location) => (
//                 <li key={location.title}>{location.address}</li>
//               ))}
//             </ul>
//           </div>
//         </div>

//         <div className="mt-14 flex flex-col-reverse items-center gap-6 border-t border-white/10 pt-8 sm:flex-row sm:justify-between">
//           <div className="flex flex-col items-center gap-4 sm:flex-row">
//             <div className="flex items-center gap-3">
//               {socialLinks.map((social) => {
//                 const Icon = socialIcons[social.label];
//                 return (
//                   <a
//                     key={social.label}
//                     href={social.href}
//                     aria-label={social.label}
//                     className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-accent"
//                   >
//                     {Icon && <Icon size={14} />}
//                   </a>
//                 );
//               })}
//             </div>
//             <p className="text-xs text-white/50">
//               © {new Date().getFullYear()} {siteConfig.name} Limited. All
//               rights reserved.
//             </p>
//           </div>

//           <div className="text-center sm:text-right">
//             <h3 className="text-sm font-semibold text-white">Legal</h3>
//             <Link
//               href="#"
//               className="mt-1 block text-xs text-white/50 transition hover:text-white"
//             >
//               Privacy Policy
//             </Link>
//           </div>
//         </div>
//       </Container>
//     </footer>
//   );
// }
import { FaXTwitter, FaLinkedinIn, FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";
import Container from "@/components/ui/Container";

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

const legalLinks = [{ label: "Privacy Policy", href: "#privacy-policy" }];

const socialLinks = [
  { label: "X", href: "#", icon: FaXTwitter },
  { label: "LinkedIn", href: "#", icon: FaLinkedinIn },
  { label: "Facebook", href: "#", icon: FaFacebookF },
  { label: "Instagram", href: "#", icon: FaInstagram },
  { label: "TikTok", href: "#", icon: FaTiktok },
];

function Logo() {
  return (
    <a
      href="#"
      className="flex items-center gap-2.5">
      <span className="flex h-8 w-8 items-center justify-center rounded-md bg-white">
        <span className="h-3 w-3 rounded-[2px] bg-brand-950" />
      </span>
      <span className="text-lg font-semibold tracking-tight text-white">ENTERRA</span>
    </a>
  );
}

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
        className="pointer-events-none absolute -bottom-48 -right-48 hidden h-[420px] w-[420px] rounded-full border border-white/10 sm:block lg:h-[520px] lg:w-[520px]"
      />

      <Container className="relative flex flex-col gap-16 pb-10 pt-16 sm:pt-20">
        <div className="flex flex-col justify-between gap-14 lg:flex-row lg:gap-24">
          {/* Brand */}
          <div className="flex max-w-sm flex-col gap-6">
            <Logo />
            <p className="text-sm leading-relaxed text-white/70">
              Spend like a local from the minute you arrive. A Naira card you fund in foreign
              currency, built for travellers and the diaspora coming to Nigeria.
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
