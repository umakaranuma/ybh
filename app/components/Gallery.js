"use client";

import { useState, useEffect } from "react";
import { galleryImages } from "../data";

export default function Gallery() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div className="gallery-grid reveal">
        {galleryImages.map((g, i) => (
          <button
            key={i}
            className={g.span}
            onClick={() => setActive(g.src)}
            aria-label={`View ${g.alt}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={g.src} alt={g.alt} loading="lazy" />
          </button>
        ))}
      </div>

      <div className={`lightbox${active ? " open" : ""}`} onClick={() => setActive(null)}>
        <button className="close" aria-label="Close">×</button>
        {active && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={active} alt="Preview" onClick={(e) => e.stopPropagation()} />
        )}
      </div>
    </>
  );
}
