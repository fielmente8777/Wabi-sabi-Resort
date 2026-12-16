"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

interface FullScreenImageViewPopUPProps {
  images: string[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

// Gallery lightbox: the whole photo (never cropped), previous / next, arrow keys,
// swipe on phones, a counter and a thumbnail strip. Esc or a click outside closes it.
const FullScreenImageViewPopUP: React.FC<FullScreenImageViewPopUPProps> = ({
  images,
  index,
  onIndexChange,
  onClose,
}) => {
  const [loading, setLoading] = useState(true);
  const touchStartX = useRef<number | null>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const total = images.length;

  const go = useCallback(
    (step: number) => {
      setLoading(true);
      onIndexChange((index + step + total) % total);
    },
    [index, total, onIndexChange]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [go, onClose]);

  // Keep the current thumbnail in view.
  useEffect(() => {
    const strip = thumbsRef.current;
    const active = strip?.children[index] as HTMLElement | undefined;
    active?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [index]);

  // Load the neighbours early so next / previous feel instant.
  useEffect(() => {
    [images[(index + 1) % total], images[(index - 1 + total) % total]].forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, [index, images, total]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    touchStartX.current = null;
  };

  const src = images[index];

  return (
    <section
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      className="fixed inset-0 z-[100] flex flex-col bg-black/90 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 md:px-8 py-3 text-white/90 text-sm tracking-widest">
        <span>
          {index + 1} / {total}
        </span>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="rounded-full p-2 hover:bg-white/15 transition"
        >
          <CloseIcon />
        </button>
      </div>

      {/* Photo */}
      <div
        className="relative flex-1 min-h-0 mx-2 md:mx-20"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="relative w-full h-full" onClick={(e) => e.stopPropagation()}>
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="h-10 w-10 rounded-full border-2 border-white/30 border-t-white animate-spin" />
            </div>
          )}
          <Image
            key={src}
            src={src}
            alt={`Wabi Sabi Resort photo ${index + 1} of ${total}`}
            fill
            sizes="100vw"
            priority
            onLoad={() => setLoading(false)}
            className={`object-contain select-none transition-opacity duration-300 ${loading ? "opacity-0" : "opacity-100"}`}
          />
        </div>

        {total > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              className="absolute left-0 md:-left-16 top-1/2 -translate-y-1/2 rounded-full bg-white/10 hover:bg-white/25 text-white p-3 transition max-md:hidden"
            >
              <Arrow dir="left" />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              className="absolute right-0 md:-right-16 top-1/2 -translate-y-1/2 rounded-full bg-white/10 hover:bg-white/25 text-white p-3 transition max-md:hidden"
            >
              <Arrow dir="right" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      <div
        ref={thumbsRef}
        className="flex gap-2 overflow-x-auto px-4 py-3 md:justify-start [scrollbar-width:none]"
        onClick={(e) => e.stopPropagation()}
      >
        {images.map((thumb, i) => (
          <button
            key={`${thumb}-${i}`}
            type="button"
            aria-label={`Show photo ${i + 1}`}
            onClick={() => {
              if (i !== index) {
                setLoading(true);
                onIndexChange(i);
              }
            }}
            className={`relative shrink-0 w-16 h-12 md:w-20 md:h-14 overflow-hidden rounded transition ${
              i === index ? "ring-2 ring-white opacity-100" : "opacity-50 hover:opacity-90"
            }`}
          >
            <Image src={thumb} alt="" fill sizes="80px" className="object-cover" />
          </button>
        ))}
      </div>
    </section>
  );
};

export default FullScreenImageViewPopUP;

const Arrow = ({ dir }: { dir: "left" | "right" }) => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d={dir === "left" ? "M15 18l-6-6 6-6" : "M9 6l6 6-6 6"}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CloseIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
