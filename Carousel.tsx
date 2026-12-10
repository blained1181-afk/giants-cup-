"use client";

import { useCallback, useRef, useState } from "react";
import type { Slide } from "@/data/images";
import { ChevronIcon } from "./Icons";

type Props = {
  slides: Slide[];
  label: string;
  ratio?: string;
  priority?: boolean;
};

export default function Carousel({ slides, label, ratio = "3 / 2", priority = false }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const onScroll = useCallback(() => {
    const t = track.current;
    if (!t || !t.clientWidth) return;
    setIndex(Math.round(t.scrollLeft / t.clientWidth));
  }, []);

  const go = (n: number) => {
    const t = track.current;
    if (!t) return;
    const k = Math.max(0, Math.min(slides.length - 1, n));
    t.scrollTo({ left: k * t.clientWidth, behavior: "auto" });
  };

  return (
    <div
      className="carousel"
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      style={{ ["--ratio" as string]: ratio }}
    >
      <div className="carousel-track" ref={track} onScroll={onScroll} tabIndex={0}>
        {slides.map((s, i) => (
          <figure
            className="carousel-slide"
            key={s.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={s.src}
              alt={s.alt}
              width={s.w}
              height={s.h}
              loading={priority && i === 0 ? "eager" : "lazy"}
              decoding="async"
              draggable={false}
            />
          </figure>
        ))}
      </div>
      <div className="carousel-bar">
        <span className="carousel-count" aria-live="polite">
          {index + 1} / {slides.length}
        </span>
        <div className="carousel-buttons">
          <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous photo">
            <ChevronIcon dir="left" size={20} />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            disabled={index === slides.length - 1}
            aria-label="Next photo"
          >
            <ChevronIcon dir="right" size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
