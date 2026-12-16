import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Cookie Policy | Enterra",
  description: "How Enterra uses cookies and similar technologies across its services.",
};

type PolicySection = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
  closing?: string;
  table?: {
    headings: string[];
    rows: string[][];
  };
};

const sections: PolicySection[] = [
  {
    heading: "1. About this Policy",
    paragraphs: [
      "This Cookie Policy explains how Enterra Limited (“Enterra”, “we”, “us” or “our”) uses cookies and similar technologies when you visit our website or use the Enterra mobile application (together, the “Services”).",
      "It should be read together with our Privacy Policy, which explains how we collect, use and protect your personal data more generally. Where cookies or similar technologies process personal data, we do so in line with the Nigeria Data Protection Act 2023 (“NDPA”), the NDPA General Application and Implementation Directive 2025 (“GAID”) and the guidance of the Nigeria Data Protection Commission (“NDPC”).",
    ],
  },
  {
    heading: "2. What are cookies and similar technologies?",
    paragraphs: [
      "Cookies are small text files that a website places on your browser or device. They help a website recognise your device, remember your actions and preferences, keep you signed in, and understand how the site is used.",
      "We also use similar technologies that work in comparable ways, including:",
    ],
    items: [
      "(a) local storage and session storage in your browser, which store small amounts of data on your device;",
      "(b) pixels and tags (small pieces of code or images) that record whether a page or email has been viewed; and",
      "(c) software development kits (SDKs) and device identifiers in our mobile application, which help the application function and help us understand how it performs.",
    ],
    closing: "In this Policy, “cookies” includes all of these technologies.",
  },
  {
    heading: "3. Why we use cookies",
    paragraphs: [
      "Enterra provides a prepaid card and wallet service that allows Nigerians in the diaspora to fund their account in foreign currency and spend in Naira in Nigeria, delivered through licensed partners. We use cookies to:",
    ],
    items: [
      "(a) keep the Services secure and protect your account, including by supporting login, multi-factor authentication and fraud prevention;",
      "(b) make the Services work properly and remember your choices;",
      "(c) understand how the Services are used so that we can improve them; and",
      "(d) measure the effectiveness of our communications and outreach.",
    ],
    closing:
      "We do not use cookies to store sensitive information such as your password, PIN, card number, BVN, NIN, bank details or identity documents. We do not sell data collected through cookies.",
  },
  {
    heading: "4. The types of cookies we use",
    table: {
      headings: ["Category", "Purpose", "Consent needed?", "Typical duration"],
      rows: [
        [
          "Strictly necessary",
          "Essential for the Services to work and be secure: session management, login and multi-factor authentication, fraud prevention, load balancing, and remembering your cookie choices.",
          "No. These cannot be switched off.",
          "Session to 12 months",
        ],
        [
          "Functional / preference",
          "Remember your settings, such as language, display preferences and details you entered previously.",
          "Yes",
          "Up to 12 months",
        ],
        [
          "Analytics / performance",
          "Collect information about how visitors use the Services (pages or screens visited, errors, device and browser type) so that we can measure and improve performance.",
          "Yes",
          "Up to 12 months",
        ],
        [
          "Marketing / advertising",
          "Measure our campaigns and show relevant Enterra content on other platforms.",
          "Yes",
          "Up to 12 months",
        ],
      ],
    },
    closing:
      "Session cookies are deleted when you close your browser or application. Persistent cookies remain on your device until they expire or you delete them.",
  },
  {
    heading: "5. Our legal basis",
    items: [
      "(a) Strictly necessary cookies: we rely on our legitimate interests in operating and securing the Services, and on what is necessary to provide the service you have asked for. These are used only to the extent needed for that purpose.",
      "(b) All other cookies: we rely on your consent. We will ask for it through our cookie banner or settings before these cookies are placed. Consent must be freely given, specific, informed and unambiguous. We do not use pre-ticked boxes, and you can use the Services without accepting non-essential cookies.",
    ],
  },
  {
    heading: "6. How to manage your choices",
    items: [
      "(a) Cookie banner and settings. When you first visit our website you will see a cookie banner that lets you accept or decline non-essential cookies, or choose by category. You can change or withdraw your consent at any time through the “Cookie Preferences” link on our website or the Settings menu in the application. Withdrawing consent does not affect the lawfulness of processing carried out before the withdrawal.",
      "(b) Browser settings. Most browsers let you block or delete cookies. Instructions vary by browser, so please use your browser’s help function. If you block all cookies, including strictly necessary ones, parts of the Services such as secure login may not work.",
      "(c) Mobile devices. You can limit tracking through your device’s privacy settings, for example by resetting or restricting your advertising identifier and by managing the permissions you have given to the application.",
    ],
  },
  {
    heading: "7. Third-party cookies",
    paragraphs: [
      "Some cookies are placed by third parties that provide services to us, identity verification and KYC vendors that you interact with during onboarding, and hosting and security providers. These third parties may process information about your use of the Services in accordance with their own privacy and cookie policies. We require our service providers to protect your data under written agreements, and we assess their data protection and security practices before engaging them.",
    ],
  },
  {
    heading: "8. International transfers",
    paragraphs: [
      "Some of our service providers may process data outside Nigeria. Where cookie data that identifies you is transferred outside Nigeria, we do so only in accordance with the NDPA, including on the basis of an adequacy decision, appropriate safeguards or another lawful transfer mechanism.",
    ],
  },
  {
    heading: "9. How long we keep information",
    paragraphs: [
      "Cookies have the lifespans set out in Section 4. Personal data collected through cookies is kept only for as long as necessary for the purposes described in this Policy and in line with our data retention schedule, after which it is deleted or anonymised.",
    ],
  },
  {
    heading: "10. Your rights",
    paragraphs: [
      "Under the NDPA, you have rights in relation to your personal data, including the right to be informed, to access it, to have it corrected or deleted, to restrict or object to its processing, to data portability, and to withdraw consent at any time. You also have the right not to be subject to a decision based solely on automated processing that significantly affects you. These rights are explained in our Privacy Policy. To exercise any of them, contact us using the details in Section 13. You also have the right to lodge a complaint with the Nigeria Data Protection Commission.",
    ],
  },
  {
    heading: "11. Children",
    paragraphs: [
      "Our Services are intended for adults and are not directed at children. We do not knowingly use cookies to collect personal data from anyone under 18.",
    ],
  },
  {
    heading: "12. Changes to this Policy",
    paragraphs: [
      "We may update this Cookie Policy from time to time, for example when we change the cookies we use or when the law changes. We will post the updated version on our website and in the application with a new “Last Updated” date. Where a change is material, we will notify you through the cookie banner, in the application or by email and, where required, ask for your consent again.",
    ],
  },
  {
    heading: "13. Contact us",
    paragraphs: [
      "If you have questions about this Cookie Policy or how we handle your data, please contact us:",
      "Enterra Limited, 22 Glover Road, Ikoyi, Lagos, Nigeria",
      "Email: info@enterra.ng",
    ],
  },
];

export default function CookiesPolicyPage() {
  return (
    <>
      <Navbar />
      <Container>
        <div className="mx-auto px-6 py-20 sm:px-8">
          <header className="text-center">
            <p className="flex items-center justify-center gap-2 text-xs font-medium tracking-[0.15em] text-[#8a8780]">
              <span aria-hidden className="inline-block h-1.5 w-1.5 bg-[#8a8780]" />
              LEGAL
            </p>
            <h1 className="mt-4 text-[44px] font-semibold leading-tight text-[#1c1c1a] sm:text-[52px]">
              Cookie Policy
            </h1>
          </header>

          <div className="mt-10">
            {sections.map((section) => (
              <section key={section.heading} className="scroll-mt-24 pt-10">
                <h2 className="text-lg font-semibold text-[#1c1c1a]">{section.heading}</h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="mt-3 text-[15px] leading-7 text-[#4a4844]">
                    {paragraph}
                  </p>
                ))}
                {section.items?.map((item) => (
                  <p key={item} className="mt-3 pl-5 text-[15px] leading-7 text-[#4a4844]">
                    {item}
                  </p>
                ))}
                {section.table && (
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[720px] border-collapse text-left text-[15px] text-[#4a4844]">
                      <thead>
                        <tr className="border-b border-[#d8d7d1]">
                          {section.table.headings.map((heading) => (
                            <th key={heading} className="px-4 py-3 font-semibold text-[#1c1c1a]">
                              {heading}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row) => (
                          <tr key={row[0]} className="border-b border-[#e7e6e1] align-top">
                            {row.map((cell, index) => (
                              <td key={index} className="px-4 py-3 leading-7">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {section.closing && (
                  <p className="mt-3 text-[15px] leading-7 text-[#4a4844]">{section.closing}</p>
                )}
              </section>
            ))}
          </div>
        </div>
      </Container>
      <Footer />
    </>
  );
}
