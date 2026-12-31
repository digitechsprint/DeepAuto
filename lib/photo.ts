import sizesFile from "@/lib/photo-sizes.json";

const files = sizesFile as unknown as Record<string, [string, ...number[]]>;

/**
 * Attributes for an <img>: the browser picks the smallest copy that is sharp
 * enough for the space (see scripts/make-photos.mjs). `sizes` says how wide the
 * photo is shown. Falls back to the original photo if no copies exist.
 */
export function photo(src: string, sizes: string) {
  const entry = files[src];
  if (!entry) return { src, decoding: "async" as const };
  const [name, ...widths] = entry;
  const url = (w: number) => `/images/r/${name}.${w}.webp`;
  return {
    src: url(widths.find((w) => w >= 1200) ?? widths[widths.length - 1]),
    srcSet: widths.map((w) => `${url(w)} ${w}w`).join(", "),
    sizes,
    decoding: "async" as const,
  };
}
