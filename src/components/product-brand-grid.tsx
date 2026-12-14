import { BrandArtwork } from "@/components/brand-artwork";
import { getBrandLogo, getBrandArtworkSrc, productRangeContent } from "@/lib/site-data";

export function ProductBrandGrid({ brands }: { brands: readonly string[] }) {
  const available = brands.filter(getBrandArtworkSrc);
  if (!available.length) return null;
  return (
    <ul className="mt-4 grid grid-cols-2 gap-2.5" aria-label={productRangeContent.brandsTitle}>
      {available.map((brand) => (
        <li
          key={brand}
          className="flex h-20 min-w-0 items-center justify-center rounded-lg border border-border/60 bg-white p-2 sm:h-24 sm:p-2.5 last:odd:translate-x-[calc(50%+5px)]"
          aria-label={brand}
          style={{ backgroundColor: getBrandLogo(brand)?.background }}
        >
          <BrandArtwork brand={brand} />
        </li>
      ))}
    </ul>
  );
}
