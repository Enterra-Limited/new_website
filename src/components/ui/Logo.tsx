import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5">
      {/* <span className="flex h-8 w-8 items-center justify-center rounded-md bg-white">
        <span className="h-3 w-3 rounded-[2px] bg-brand-950" />
      </span>
      <span className="text-lg font-semibold tracking-tight text-white">
        ENTERRA
      </span> */}
      <Image
        src="/white-logo.svg"
        alt="Logo"
        width="120"
        height={30}
      />
    </Link>
  );
}
