"use client";

import { useState, useRef } from "react";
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
  const thumbRef = useRef<HTMLDivElement>(null);

  const scrollThumbs = (dir: "left" | "right") => {
    thumbRef.current?.scrollBy({ left: dir === "left" ? -220 : 220, behavior: "smooth" });
  };

  const active = images[selectedIndex] ?? images[0];

  return (
    <div className="flex flex-col gap-4">
      {/* Main viewport */}
      <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-zinc-200 shadow-sm group">
        <Image
          src={active.src}
          alt={`${productName} - ${active.label}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-contain object-center p-6 sm:p-8 transition-transform duration-700 ease-out group-hover:scale-105"
        />

      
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
