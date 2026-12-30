"use client";

import { useState } from "react";
import { ARTWORK, type ArtId } from "@/data/artwork";
import { PanelFallback } from "./ornament";

/**
 * A public-domain painting with a warm tone and vignette. If the picture cannot
 * load, a drawn panel takes its place.
 */
export function ArtBanner({
  id,
  className = "",
  sizes = "100vw",
  priority = false,
  credit = true,
}: {
  id: ArtId;
  className?: string;
  sizes?: string;
  priority?: boolean;
  credit?: boolean;
}) {
  const art = ARTWORK[id];
  const [failed, setFailed] = useState(false);

  // The error can fire before React is listening, so check again on attach.
  const attach = (img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth === 0) setFailed(true);
  };

  return (
    <figure>
      <div className={`art ${className}`}>
        {failed ? (
          <PanelFallback />
        ) : (
          // Wikimedia already serves resized copies, so next/image would only add a step.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            ref={attach}
            src={art.src}
            srcSet={art.srcSet}
            sizes={sizes}
            width={art.width}
            height={art.height}
            alt={art.alt}
            style={{ objectPosition: art.focus }}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding="async"
            onError={() => setFailed(true)}
          />
        )}
      </div>
      {credit && !failed && (
        <figcaption className="mt-2 text-sm text-faded">
          {art.artist}, <cite>{art.title}</cite>, {art.date}
        </figcaption>
      )}
    </figure>
  );
}
