/* eslint-disable @next/next/no-img-element */
import { photo } from "@/lib/photo";

/**
 * A photo that fills its (positioned) parent and sits behind the parent's other
 * content. Loads only when it is about to be seen, unless `priority` is set.
 */
export function PhotoFill({ src, sizes, priority = false, className = "" }: { src: string; sizes: string; priority?: boolean; className?: string }) {
  return (
    <img
      {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
      {...photo(src, sizes)}
      alt=""
      className={`photo-fill ${className}`.trim()}
    />
  );
}
