import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import BackToTopButton from "@/components/privacy-policy/BackButton";
import Container from "@/components/ui/Container";
import type { Metadata } from "next";

export type PolicyBlock = { type: "p"; text: string } | { type: "ul"; items: string[] };

export interface PolicySection {
  id: string;
  heading: string;
  blocks: PolicyBlock[];
}

export const effectiveDate = "2026";

export const intro =
  'At Enterra, we believe your privacy is foundational — not an afterthought. This Privacy Policy explains how Enterra Limited ("Enterra," "we," "our," or "us") collects, uses, shares, and protects your personal information when you use our mobile application, website (enterra.ng), and related services (collectively, the "Services"). Please read this policy carefully. By using our Services, you agree to the practices described herein.';

export const sections: PolicySection[] = [
  {
    id: "information-we-collect",
    heading: "1. Information We Collect",
    blocks: [
      {
        type: "p",
        text: "We collect information you provide directly, information generated through your use of our Services, and information from third-party partners necessary to deliver our financial services.",
      },
      { type: "p", text: "Information you provide to us:" },
      {
        type: "ul",
        items: [
          "Account registration: Full name, email address, phone number, date of birth, nationality, and residential address.",
          "Identity verification (KYC): Government-issued ID (passport, national ID), Bank Verification Number (BVN) for Nigerian passport holders, selfie/biometric data, and proof of address — processed via our KYC partner.",
          "Payment information: Card details, bank account information, and transaction history. We do not store full card numbers; this is handled by our PCI-compliant payment processors.",
          "Communications: Messages, emails, or support requests you send to us.",
        ],
      },
      { type: "p", text: "Information collected automatically:" },
      {
        type: "ul",
        items: [
          "Device identifiers (device ID, OS version, app version)",
          "IP address and approximate location",
          "Log data (pages visited, features used, timestamps)",
          "Crash reports and performance diagnostics",
        ],
      },
      { type: "p", text: "Information from third parties:" },
      {
        type: "ul",
        items: [
          "Identity verification results and fraud signals from Sumsub",
          "Transaction processing data from Stripe, Fincra, and Sudo Africa",
          "Banking data from Safe Haven Microfinance Bank (our NGN settlement bank)",
        ],
      },
    ],
  },
  {
    id: "how-we-use-your-information",
    heading: "2. How We Use Your Information",
    blocks: [
      { type: "p", text: "We use your information for the following purposes:" },
      {
        type: "ul",
        items: [
          "Providing our Services: Processing fund transfers, issuing and managing your Naira prepaid card, facilitating FX conversion, and enabling card transactions in Nigeria.",
          "Identity verification and compliance: Meeting CBN KYC/AML requirements.",
          "Fraud prevention and security.",
          "Customer support.",
          "Communications: Transactional notifications, account updates, and promotional info (with consent).",
          "Legal obligations: Compliance with laws, regulations, and reporting requirements.",
          "Product improvement: Usage analysis to improve features and fix bugs.",
        ],
      },
      {
        type: "p",
        text: "Legal bases (NDPR / GDPR): We process your personal data on the bases of contractual necessity (to provide the Services you requested), legal obligation (regulatory compliance), legitimate interests (fraud prevention, security), and — where required — your explicit consent.",
      },
    ],
  },
  {
    id: "how-we-share-your-information",
    heading: "3. How We Share Your Information",
    blocks: [
      {
        type: "p",
        text: "We do not sell your personal data. We share your information only as described below:",
      },
      {
        type: "ul",
        items: [
          "Service providers: We share data with third-party vendors who process data on our behalf, including Sumsub (KYC), Stripe (payment processing), Fincra (FX conversion and IMTO services), Sudo Africa (card issuance), and Safe Haven MFB (NGN settlement). These partners are contractually bound to process data only as directed and to maintain appropriate security standards.",
          "Regulatory and legal authorities: We may disclose information to the CBN, NFIU, EFCC, or other competent authorities where required by applicable law or regulation, including AML/CFT reporting obligations.",
          "Business transfers: In the event of a merger, acquisition, or sale of all or substantially all of our assets, your information may be transferred to the acquiring entity, subject to equivalent privacy protections.",
          "With your consent: We may share information for any other purpose with your explicit prior consent.",
        ],
      },
    ],
  },
  {
    id: "data-retention",
    heading: "4. Data Retention",
    blocks: [
      {
        type: "p",
        text: "We retain your personal information for as long as necessary to provide our Services and comply with our legal obligations:",
      },
      {
        type: "ul",
        items: [
          "Account and transaction data is retained for a minimum of 5 years after account closure, in accordance with CBN AML/CFT regulations.",
          "KYC documentation is retained for 5 years following the end of the customer relationship, as required by the Money Laundering (Prevention and Prohibition) Act 2022.",
          "Inactive accounts may be closed after a period of inactivity, subject to applicable unclaimed funds regulations.",
        ],
      },
      {
        type: "p",
        text: "When retention periods expire, we securely delete or anonymize your data.",
      },
    ],
  },
  {
    id: "data-security",
    heading: "5. Data Security",
    blocks: [
      {
        type: "p",
        text: "We implement industry-standard technical and organizational measures to protect your personal information, including:",
      },
      {
        type: "ul",
        items: [
          "TLS encryption for all data in transit",
          "Encryption of sensitive data at rest",
          "PCI-DSS compliant card data handling via our payment partners",
          "Role-based access controls and audit logging",
          "Regular security assessments and vulnerability testing",
        ],
      },
      {
        type: "p",
        text: "No system is entirely immune to risk. If you suspect unauthorized access to your account, contact us immediately at hello@enterra.ng.",
      },
    ],
  },
  {
    id: "your-rights-and-choices",
    heading: "6. Your Rights and Choices",
    blocks: [
      {
        type: "p",
        text: "Subject to applicable law, you have the following rights regarding your personal data:",
      },
      {
        type: "ul",
        items: [
          "Access: Request a copy of the personal data we hold about you.",
          "Correction: Request correction of inaccurate or incomplete data.",
          "Deletion: Request deletion of your personal data, subject to legal retention obligations.",
          "Portability: Request your data in a structured, machine-readable format.",
          "Objection / Restriction: Object to certain processing activities or request that we restrict processing in specific circumstances.",
          "Withdraw consent: Where processing is based on consent, withdraw it at any time without affecting prior processing.",
        ],
      },
      {
        type: "p",
        text: "To exercise any of these rights, contact us at hello@enterra.ng. We will respond within 30 days. Note that some rights are subject to overriding legal obligations (e.g., regulatory data retention requirements).",
      },
      {
        type: "p",
        text: 'Marketing communications: You may opt out of promotional emails at any time by clicking "Unsubscribe" in any marketing email or by contacting us directly. Transactional and regulatory notices are not subject to opt-out.',
      },
    ],
  },
  {
    id: "childrens-privacy",
    heading: "7. Children's Privacy",
    blocks: [
      {
        type: "p",
        text: "Our Services are intended solely for individuals aged 18 and above. We do not knowingly collect personal information from anyone under 18. If we become aware that a minor has provided us with personal data, we will take steps to delete it promptly. If you believe a minor has submitted information to us, please contact us at hello@enterra.ng.",
      },
    ],
  },
  {
    id: "international-data-transfers",
    heading: "8. International Data Transfers",
    blocks: [
      {
        type: "p",
        text: "Enterra is incorporated in Delaware, USA, and operates in Nigeria. Your data may be processed in the United States, Nigeria, and other countries where our service providers operate. When we transfer personal data internationally, we ensure appropriate safeguards are in place — including contractual protections consistent with the Nigeria Data Protection Regulation (NDPR) and, where applicable, GDPR Standard Contractual Clauses.",
      },
    ],
  },
  {
    id: "third-party-services",
    heading: "9. Third-Party Services",
    blocks: [
      {
        type: "p",
        text: "Our app and website may contain links to or integrations with third-party services. This Policy does not apply to those third parties. We encourage you to review the privacy policies of any third-party service you use in connection with Enterra.",
      },
    ],
  },
  {
    id: "changes-to-this-policy",
    heading: "10. Changes to This Policy",
    blocks: [
      {
        type: "p",
        text: "We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. When we make material changes, we will notify you by email (to the address associated with your account) and/or by a prominent notice within the app at least 14 days before the change takes effect. Your continued use of our Services after the effective date constitutes your acceptance of the updated Policy.",
      },
    ],
  },
  {
    id: "contact-us",
    heading: "11. Contact Us",
    blocks: [
      {
        type: "p",
        text: "If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact our Privacy team:",
      },
      {
        type: "ul",
        items: ["Email: hello@enterra.ng", "Website: enterra.ng", "Address: Ikoyi, Lagos, Nigeria"],
      },
      {
        type: "p",
        text: "If you are not satisfied with our response, you have the right to lodge a complaint with the Nigeria Data Protection Commission (NDPC) at ndpc.gov.ng.",
      },
    ],
  },
];

export const metadata: Metadata = {
  title: "Privacy Policy | Enterra",
  description:
    "How Enterra Limited collects, uses, shares, and protects your personal information across our app, website, and related services.",
};

const CONTACT_PATTERN = /(hello@enterra\.ng|enterra\.ng)/g;
const CONTACT_MATCH = /^(hello@enterra\.ng|enterra\.ng)$/;

function linkify(text: string) {
  const parts = text.split(CONTACT_PATTERN);
  return parts.map((part, index) =>
    CONTACT_MATCH.test(part) ?
      <a
        key={index}
        href={part.includes("@") ? `mailto:${part}` : `https://${part}`}
        className="font-semibold text-[#1c1c1a] underline underline-offset-2">
        {part}
      </a>
    : <span key={index}>{part}</span>,
  );
}

function Block({ block }: { block: PolicyBlock }) {
  if (block.type === "ul") {
    return (
      <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-[#9b9890]">
        {block.items.map((item) => (
          <li
            key={item}
            className="text-[15px] leading-7 text-[#4a4844]">
            {linkify(item)}
          </li>
        ))}
      </ul>
    );
  }
  return <p className="mt-3 text-[15px] leading-7 text-[#4a4844]">{linkify(block.text)}</p>;
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <Container>
        <div className="mx-auto px-6 py-20 sm:px-8">
          <header className="text-center">
            <p className="flex items-center justify-center gap-2 text-xs font-medium tracking-[0.15em] text-[#8a8780]">
              <span
                aria-hidden
                className="inline-block h-1.5 w-1.5 bg-[#8a8780]"
              />
              LEGAL
            </p>
            <h1 className="mt-4 text-[44px] font-semibold leading-tight text-[#1c1c1a] sm:text-[52px]">
              Privacy Policy
            </h1>
          </header>

          <p className="mt-10 text-[15px] leading-7 text-[#4a4844]">{intro}</p>

          <nav
            aria-label="Table of contents"
            className="sr-only">
            <ol>
              {sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.heading}</a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-4">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 pt-10">
                <h2 className="text-lg font-semibold text-[#1c1c1a]">{section.heading}</h2>
                {section.blocks.map((block, index) => (
                  <Block
                    key={index}
                    block={block}
                  />
                ))}
              </section>
            ))}
          </div>
        </div>

        <BackToTopButton />
      </Container>
      <Footer />
    </>
  );
}
