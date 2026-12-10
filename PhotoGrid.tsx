"use client";

import { useEffect, useRef, useState } from "react";
import type { Slide } from "@/data/images";
import { ChevronIcon, CloseIcon } from "./Icons";

export default function PhotoGrid({ photos }: { photos: Slide[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);

  const open = (i: number) => {
    setActive(i);
    dialog.current?.showModal();
  };
  const step = (d: number) => setActive((a) => (a + d + photos.length) % photos.length);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (!el.open) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const current = photos[active];

  return (
    <>
      <ul className="photo-grid">
        {photos.map((p, i) => (
          <li key={p.src}>
            <button type="button" onClick={() => open(i)} aria-label={`Enlarge photo: ${p.alt}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Photo viewer"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
      >
        <button type="button" className="lightbox-close" onClick={() => dialog.current?.close()} aria-label="Close photo viewer">
          <CloseIcon size={22} />
        </button>
        <button type="button" className="lightbox-nav prev" onClick={() => step(-1)} aria-label="Previous photo">
          <ChevronIcon dir="left" size={26} />
        </button>
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.src}
            alt={current.alt}
            style={{ maxWidth: `min(100%, ${Math.round(current.w * 1.7)}px)` }}
          />
          <figcaption>
            {current.alt}
            <span>
              {active + 1} / {photos.length}
            </span>
          </figcaption>
        </figure>
        <button type="button" className="lightbox-nav next" onClick={() => step(1)} aria-label="Next photo">
          <ChevronIcon dir="right" size={26} />
        </button>
      </dialog>
    </>
  );
}
