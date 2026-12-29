"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { tankiPhotos } from "@/data/site";

/** Galeri foto armada truck tanki air dengan lightbox (klik foto untuk memperbesar). */
export function TankiGallery() {
  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const count = tankiPhotos.length;
  const show = (index: number) => setActive((index + count) % count);

  useEffect(() => {
    if (active === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      else if (e.key === "ArrowRight")
        setActive((i) => (i === null ? null : (i + 1) % tankiPhotos.length));
      else if (e.key === "ArrowLeft")
        setActive((i) => (i === null ? null : (i + tankiPhotos.length - 1) % tankiPhotos.length));
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active]);

  const current = active === null ? null : tankiPhotos[active];

  return (
    <div className="tanki-gallery">
      <div className="tanki-gallery-head">
        <h3>Galeri Truck Tanki Air</h3>
        <span>{count} foto armada</span>
      </div>

      <div className="tanki-grid">
        {tankiPhotos.map((photo, i) => (
          <button
            type="button"
            className="tanki-thumb"
            key={photo.src}
            onClick={() => setActive(i)}
            aria-label={`Perbesar ${photo.alt}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 560px) 50vw, (max-width: 1100px) 25vw, 220px"
              className="tanki-thumb-photo"
            />
          </button>
        ))}
      </div>

      {current ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Galeri Truck Tanki Air"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActive(null);
          }}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setActive(null)}
            aria-label="Tutup galeri"
            ref={closeRef}
          >
            &times;
          </button>

          <button
            type="button"
            className="lightbox-nav lightbox-prev"
            onClick={() => show((active ?? 0) - 1)}
            aria-label="Foto sebelumnya"
          >
            &#8249;
          </button>

          <figure className="lightbox-figure">
            <div className="lightbox-stage">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="(max-width: 860px) 100vw, 80vw"
                className="lightbox-photo"
              />
            </div>
            <figcaption className="lightbox-caption">
              <span>{current.alt}</span>
              <span className="lightbox-counter">
                {(active ?? 0) + 1} / {count}
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            className="lightbox-nav lightbox-next"
            onClick={() => show((active ?? 0) + 1)}
            aria-label="Foto berikutnya"
          >
            &#8250;
          </button>
        </div>
      ) : null}
    </div>
  );
}
