"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, CheckCircle2, Sparkles } from "lucide-react";

interface GalleryImage {
  src: string;
  label: string;
}

interface ProductGalleryProps {
  images: GalleryImage[];
  productName: string;
  modelCode: string;
  isBestseller?: boolean;
}

export default function ProductGallery({
  images,
  productName,
  modelCode,
  isBestseller,
}: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const thumbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (images.length <= 1 || paused) return;
    const timer = setInterval(() => {
      setSelectedIndex((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [images.length, paused]);

  const scrollThumbs = (dir: "left" | "right") => {
    thumbRef.current?.scrollBy({ left: dir === "left" ? -220 : 220, behavior: "smooth" });
  };

  const active = images[selectedIndex] ?? images[0];

  return (
    <div className="flex flex-col gap-4">
      {/* Main viewport */}
      <div
        className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-zinc-200 shadow-sm group"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          className="flex w-full h-full transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${selectedIndex * 100}%)` }}
        >
          {images.map((img, i) => (
            <div key={img.src + i} className="relative w-full h-full shrink-0">
              <Image
                src={img.src}
                alt={`${productName} - ${img.label}`}
                fill
                priority={i === 0}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain object-center p-6 sm:p-8 transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div className="relative flex items-center gap-2">
          {images.length > 4 && (
            <button
              type="button"
              onClick={() => scrollThumbs("left")}
              aria-label="Scroll thumbnails left"
              className="w-8 h-8 shrink-0 rounded-full bg-white border border-zinc-200 shadow-xs flex items-center justify-center text-zinc-700 hover:text-[#ed2690] hover:border-[#ed2690] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}

          <div
            ref={thumbRef}
            className="flex items-center gap-2.5 overflow-x-auto scrollbar-none scroll-smooth flex-1 py-1"
          >
            {images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`relative w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-xl overflow-hidden border-2 bg-zinc-50 transition-all cursor-pointer ${
                  selectedIndex === idx
                    ? "border-[#ed2690] ring-2 ring-[#ed2690]/20 shadow-sm"
                    : "border-zinc-200 hover:border-zinc-300 opacity-75 hover:opacity-100"
                }`}
                title={img.label}
              >
                <Image
                  src={img.src}
                  alt={img.label}
                  fill
                  sizes="80px"
                  className="object-contain object-center p-1"
                />
              </button>
            ))}
          </div>

          {images.length > 4 && (
            <button
              type="button"
              onClick={() => scrollThumbs("right")}
              aria-label="Scroll thumbnails right"
              className="w-8 h-8 shrink-0 rounded-full bg-white border border-zinc-200 shadow-xs flex items-center justify-center text-zinc-700 hover:text-[#ed2690] hover:border-[#ed2690] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
