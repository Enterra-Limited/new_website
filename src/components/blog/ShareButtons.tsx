// "use client";
// 
// import { useState } from "react";
// import { HiLink } from "react-icons/hi2";
// import { FaXTwitter, FaLinkedinIn, FaFacebookF, FaWhatsapp } from "react-icons/fa6";
// 
// export default function ShareButtons({ url, title }: { url: string; title: string }) {
//   const [copied, setCopied] = useState(false);
// 
//   const handleCopy = async () => {
//     try {
//       await navigator.clipboard.writeText(url);
//       setCopied(true);
//       setTimeout(() => setCopied(false), 2000);
//     } catch {
//       // Clipboard API can fail (permissions, insecure context) — fail silently,
//       // the button just won't show the "Copied" state.
//     }
//   };
// 
//   const encodedUrl = encodeURIComponent(url);
//   const encodedTitle = encodeURIComponent(title);
// 
//   const links = [
//     {
//       label: "X",
//       href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
//       icon: FaXTwitter,
//     },
//     {
//       label: "LinkedIn",
//       href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
//       icon: FaLinkedinIn,
//     },
//     {
//       label: "Facebook",
//       href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
//       icon: FaFacebookF,
//     },
//     {
//       label: "WhatsApp",
//       href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
//       icon: FaWhatsapp,
//     },
//   ];
// 
//   return (
//     <div className="flex flex-col gap-3">
//       <p className="text-sm font-medium text-brand-950">Share via</p>
//       <div className="flex items-center gap-3">
//         <button
//           type="button"
//           onClick={handleCopy}
//           aria-label="Copy link"
//           className="relative flex h-11 w-11 items-center justify-center rounded-full border border-brand-950/10 text-brand-950 transition hover:bg-brand-950/5">
//           <HiLink size={16} />
//           {copied && (
//             <span className="absolute -top-9 rounded-md bg-brand-950 px-2 py-1 text-xs text-white">
//               Copied!
//             </span>
//           )}
//         </button>
//         {links.map(({ label, href, icon: Icon }) => (
//           <a
//             key={label}
//             href={href}
//             target="_blank"
//             rel="noopener noreferrer"
//             aria-label={`Share on ${label}`}
//             className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-950/10 text-brand-950 transition hover:bg-brand-950/5">
//             <Icon size={16} />
//           </a>
//         ))}
//       </div>
//     </div>
//   );
// }

export {};
