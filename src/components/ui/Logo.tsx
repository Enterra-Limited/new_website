import Image from "next/image";
import Link from "next/link";

export default function Logo({
  variant = "white",
}: {
  variant?: "white" | "black";
}) {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5">
      <Image
        src={variant === "black" ? "/black-logo.svg" : "/white-logo.svg"}
        alt="Enterra"
        width={120}
        height={30}
      />
    </Link>
  );
}
