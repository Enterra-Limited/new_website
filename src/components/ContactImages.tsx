import Image from "next/image";

// Replace these with the real asset paths once photography is available in `public/images/contact`.
const images = [
  {
    src: "/images/contact/card-in-hand.jpg",
    alt: "Hand holding a stack of cards, selecting one to pay with",
  },
  {
    src: "/images/contact/woman-on-phone.jpg",
    alt: "Woman smiling while looking at her phone at a cafe table",
  },
];

export default function ContactImages() {
  return (
    <div className="flex gap-3 lg:w-[300px]">
      {images.map((image) => (
        <div
          key={image.src}
          className="relative aspect-[3/5] flex-1 overflow-hidden rounded-xl bg-[#e4e2dc]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 150px, 45vw"
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}
