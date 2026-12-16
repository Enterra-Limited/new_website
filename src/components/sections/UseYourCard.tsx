import { FaGooglePlay, FaApple } from "react-icons/fa6";
import StoreLink from "@/components/ui/StoreLink";
import PhotoGallery from "../PhoneGallery";
import Container from "../ui/Container";

export function PlayStoreIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      aria-hidden>
      <path
        d="M4 2.5c-.3.2-.5.6-.5 1v17c0 .4.2.8.5 1l9.6-9.5L4 2.5Z"
        fill="#00D2FF"
      />
      <path
        d="M13.6 12 4 2.5c.2-.1.4-.1.6 0l11 6.3-2 3.2Z"
        fill="#00F076"
      />
      <path
        d="M13.6 12l2 3.2-11 6.3c-.2.1-.4.1-.6 0l9.6-9.5Z"
        fill="#EF4444"
      />
      <path
        d="m15.6 15.2-2-3.2 2-3.2 3 1.7c.6.4.6 1.6 0 2l-3 1.7Z"
        fill="#FFC107"
      />
    </svg>
  );
}

export function AppleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="currentColor"
      aria-hidden>
      <path d="M16.7 12.4c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.8-.9-3-.9-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.3.9-1.3 1.3-2.6 1.3-2.7-.1 0-2.5-1-2.5-3.6ZM14.5 5.4c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 1.9-.5 2.5-1.2Z" />
    </svg>
  );
}

export default function UseYourCardSection() {
  return (
    <section className="bg-[#f2f1ee] px-6 py-24 sm:px-8">
      <Container>
        <div className="mx-auto text-center">
          <p className="flex items-center justify-center gap-2 text-xs font-medium tracking-[0.15em] text-[#8a8780]">
            <span
              aria-hidden
              className="inline-block h-1.5 w-1.5 bg-[#8a8780]"
            />
            USE YOUR CARD
          </p>
          <h2 className="mt-4 text-[40px] font-semibold leading-tight text-[#1c1c1a] sm:text-[48px]">
            Spend naira wherever Nigeria takes you.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-6 text-[#6b6863]">
            From airport rides and coffee to local markets, restaurants, hotels and online shopping, your Enterra card is made for the everyday spending that makes a trip feel easy.
          </p>

          <StoreLink
            variant="unstyled"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0f3a33] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0c2b26]">
            Get Enterra App
            <span className="flex items-center gap-1.5 pl-1">
              <FaGooglePlay size={20} />
              <FaApple size={23} />
            </span>
          </StoreLink>
        </div>

        <div className="mx-auto mt-16">
          <PhotoGallery />
        </div>
      </Container>
    </section>
  );
}
