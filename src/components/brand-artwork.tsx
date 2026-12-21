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
      className="h-[80px] w-[200px] max-h-full max-w-full overflow-hidden"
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
      className="h-[80px] w-[200px] max-h-full max-w-full object-contain"
    />
  );
}
