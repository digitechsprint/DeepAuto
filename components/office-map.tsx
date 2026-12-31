"use client";

import { useEffect, useState } from "react";
import { ArrowIcon } from "@/components/site";
import type { Plant } from "@/lib/company";

/** One office: map, address and links that open it in the visitor's own app. */
export function OfficeMap({ plant, company }: { plant: Plant; company: string }) {
  const { query, point } = plant;
  const q = encodeURIComponent(query);
  const google = `https://www.google.com/maps/search/?api=1&query=${q}`;
  const [open, setOpen] = useState(google);

  // On Android a geo: link brings up the phone's own "Open with" list (Maps, Uber, ...).
  useEffect(() => {
    if (!/Android/i.test(navigator.userAgent)) return;
    setOpen(point ? `geo:${point}?q=${point}(${encodeURIComponent(company)})` : `geo:0,0?q=${q}`);
  }, [point, q, company]);

  const inApp = open.startsWith("geo:");
  const [lat, lng] = point?.split(",") ?? [];
  const newTab = { target: "_blank", rel: "noreferrer" };
  return (
    <article className="office-map">
      <div className="office-map-frame">
        <iframe title={`Map: ${plant.name}, ${plant.city}`} src={`https://maps.google.com/maps?q=${q}&z=${point ? 16 : 13}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </div>
      <div className="office-map-body">
        <h3>{plant.name}</h3>
        <address>{plant.address}</address>
        <a href={open} className="button button-dark" {...(inApp ? {} : newTab)}>Open in maps app <ArrowIcon /></a>
        <p className="office-map-apps">
          <span>Or choose:</span>
          <a href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} {...newTab}>Google Maps</a>
          <a href={point ? `https://maps.apple.com/?ll=${point}&q=${encodeURIComponent(company)}` : `https://maps.apple.com/?q=${q}`} {...newTab}>Apple Maps</a>
          {point && <a href={`https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[latitude]=${lat}&dropoff[longitude]=${lng}&dropoff[nickname]=${encodeURIComponent(company)}`} {...newTab}>Uber</a>}
        </p>
      </div>
    </article>
  );
}
