import { MapPin, Phone, Mail, Clock } from "lucide-react";
import type { ReactNode } from "react";

interface InfoRow {
  icon: ReactNode;
  text: string;
}

interface InfoCard {
  title: string;
  rows: InfoRow[];
}

const iconWrapClass =
  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#e3f1ed] text-[#0c2b26]";

const cards: InfoCard[] = [
  {
    title: "US Office",
    rows: [
      { icon: <MapPin size={16} />, text: "1207 Delaware Ave #3208, Wilmington, DE 19806" },
      { icon: <Phone size={16} />, text: "(302) 251-1656" },
    ],
  },
  {
    title: "Nigeria Office",
    rows: [
      { icon: <MapPin size={16} />, text: "22 Glover Road, Ikoyi, Lagos" },
      { icon: <Phone size={16} />, text: "09161222817" },
    ],
  },
  {
    title: "Email",
    rows: [
      { icon: <Mail size={16} />, text: "hello@enterra.ng" },
      { icon: <Clock size={16} />, text: "We typically respond within 1 business day." },
    ],
  },
];

export default function ContactInfoCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {cards.map((card) => (
        <div
          key={card.title}
          className="rounded-2xl bg-white p-6">
          <h3 className="text-base font-semibold text-[#1c1c1a]">{card.title}</h3>
          <div className="mt-4 flex flex-col gap-3">
            {card.rows.map((row, index) => (
              <div
                key={index}
                className="flex items-center gap-3">
                <span className={iconWrapClass}>{row.icon}</span>
                <span className="text-sm text-[#4a4844]">{row.text}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
