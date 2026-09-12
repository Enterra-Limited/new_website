import Image from "next/image";

function Frame({ image, sizes }: { image: GalleryImage; sizes: string }) {
  return (
    <div
      className="relative w-full overflow-hidden bg-[#e4e2dc]"
      style={{ aspectRatio: `${image.width} / ${image.height}` }}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        className="object-cover"
      />
    </div>
  );
}

export interface GalleryImage {
  src: string;
  alt: string;
  /** Natural width/height used only to size the aspect ratio box. */
  width: number;
  height: number;
}

export interface GalleryColumn {
  /** Offset (px) that pushes this column down at the `lg` breakpoint, creating the wave silhouette. */
  offset: number;
  images: GalleryImage[];
}

// Replace these `src` values with the real asset paths (e.g. `/images/gallery/scooter.jpg`)
// once the photography is in `public/images/gallery`. Width/height below are only used to
// lock each frame's aspect ratio, matching the reference design.
export const galleryColumns: GalleryColumn[] = [
  {
    offset: 0,
    images: [
      {
        src: "/guy-with-bike.jpg",
        alt: "Man checking his phone while riding an e-scooter",
        width: 256,
        height: 279,
      },
      {
        src: "/two-ladies.png",
        alt: "Two friends carrying shopping bags at a clothing market",
        width: 256,
        height: 184,
      },
      {
        src: "/guy-with-red-top.png",
        alt: "Sacks of goods stacked at an open-air market",
        width: 256,
        height: 135,
      },
    ],
  },
  {
    offset: 94,
    images: [
      {
        src: "/dish.png",
        alt: "Overhead view of a plated meal with garnish",
        width: 255,
        height: 268,
      },
      {
        src: "/guy-headphone.png",
        alt: "Man relaxing in a green lounge chair checking his phone",
        width: 255,
        height: 258,
      },
    ],
  },
  {
    offset: 232,
    images: [
      {
        src: "/building.png",
        alt: "Sunlit atrium filled with tall palm trees",
        width: 252,
        height: 391,
      },
    ],
  },
  {
    offset: 94,
    images: [
      {
        src: "/taxi.png",
        alt: "Red ride-hailing car parked at night",
        width: 256,
        height: 259,
      },
      {
        src: "/shop.png",
        alt: "Refrigerated aisle inside a grocery store",
        width: 256,
        height: 258,
      },
    ],
  },
  {
    offset: 0,
    images: [
      {
        src: "/fuel-dispenser.png",
        alt: "Digital fuel price display at a filling station",
        width: 244,
        height: 279,
      },
      {
        src: "/three-girls.png",
        alt: "Three friends toasting drinks by the water",
        width: 244,
        height: 161,
      },
      {
        src: "/lady-with-green-pant.png",
        alt: "Woman smiling on a red couch in a cafe",
        width: 244,
        height: 158,
      },
    ],
  },
];

// Flat order (top-to-bottom, left-to-right) used for the simpler mobile/tablet grid.
export const galleryImagesFlat: GalleryImage[] = galleryColumns.flatMap((column) => column.images);

export default function PhotoGallery() {
  return (
    <>
      {/* Desktop / large screens: the exact 5-column wave layout from the design. */}
      <div className="hidden gap-4 lg:flex">
        {galleryColumns.map((column, columnIndex) => (
          <div
            key={columnIndex}
            className="flex flex-1 flex-col gap-3"
            style={{ marginTop: column.offset, borderRadius: 30 }}>
            {column.images.map((image) => (
              <Frame
                key={image.src}
                image={image}
                sizes="(min-width: 1024px) 20vw, 50vw"
              />
            ))}
          </div>
        ))}
      </div>

      {/* Smaller screens: a simple, evenly balanced grid (no stagger, still varied aspect ratios). */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:hidden">
        {galleryImagesFlat.map((image) => (
          <div style={{ borderRadius: 30 }}>
            <Frame
              key={image.src}
              image={image}
              sizes="(min-width: 640px) 33vw, 50vw"
            />
          </div>
        ))}
      </div>
    </>
  );
}
