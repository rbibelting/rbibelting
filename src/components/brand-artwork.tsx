import { getBrandFrame, getBrandArtworkSrc, getBrandLogoAlt } from "@/lib/site-data";

export function BrandArtwork({ brand }: { brand: string }) {
  const frame = getBrandFrame(brand);
  const src = getBrandArtworkSrc(brand);
  if (!src) return null;
  const alt = getBrandLogoAlt(brand);
  return frame ? (
    <svg
      viewBox={frame.viewBox}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={alt}
      className="w-full max-h-full overflow-hidden"
    >
      <image href={src} width={frame.width} height={frame.height} />
    </svg>
  ) : (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      className="size-full object-contain"
    />
  );
}
