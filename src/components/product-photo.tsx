import { getImageAlt, responsiveProductImage } from "@/lib/site-data";

export function ProductPhoto({
  src,
  alt,
  loading,
  fit = "cover",
  bounds,
}: {
  src: string;
  alt: string;
  loading?: "lazy" | "eager";
  fit?: "cover" | "contain";
  bounds?: import("@/lib/site-data").ProductShowcasePhoto["bounds"];
}) {
  if (bounds) {
    const [left, top, width, height, ratio] = bounds;
    // Fit the product itself inside the available space while preserving the photo's ratio.
    return (
      <div
        data-product-photo
        className="relative size-full overflow-hidden bg-white [container-type:size]"
      >
        <img
          src={src}
          {...responsiveProductImage(src)}
          alt={getImageAlt(src, alt)}
          loading={loading ?? "lazy"}
          decoding="async"
          className="absolute left-1/2 top-1/2 h-auto w-auto max-w-none"
          style={{
            width: `min(var(--photo-width, (100cqw - 112px)) * ${100 / width}, var(--photo-height, 90cqh) * ${(100 * ratio) / height})`,
            transform: `translate(-${left + width / 2}%, -${top + height / 2}%)`,
          }}
        />
      </div>
    );
  }
  return (
    <div data-product-photo className="size-full overflow-hidden">
      <img
        src={src}
        {...responsiveProductImage(src)}
        alt={getImageAlt(src, alt)}
        loading={loading ?? "lazy"}
        decoding="async"
        width={1672}
        height={941}
        className={fit === "contain" ? "size-full object-contain" : "size-full object-cover"}
      />
    </div>
  );
}
