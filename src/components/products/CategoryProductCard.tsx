"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import InquireButton from "@/components/ui/InquireButton";
import { ProductCategory } from "@/data/productCategoriesData";

interface CategoryProductCardProps {
  category: ProductCategory;
  index: number;
}

export default function CategoryProductCard({
  category,
  index,
}: CategoryProductCardProps) {
  // Default clean DUO view image (Open + Closed Umbrella Duo)
  const duoImage =
    category.images?.duo ||
    category.gallery?.[0]?.src ||
    `/images/products/categories/${category.slug}/duo.jpg`;

  return (
    <div className="group bg-white rounded-[20px] sm:rounded-[16px] p-3.5 sm:p-4 border border-zinc-200/80 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between">
      {/* 1. Image Container with Internal Padding & Clean Rounded Corners */}
      <div>
        <div className="relative w-full aspect-[4/3] rounded-[12px] sm:rounded-[10px] overflow-hidden bg-gradient-to-b from-[#eeeaf3] to-[#e4dfea]">
          {/* Main Clickable Image showing the clean DUO View */}
          <Link
            href={category.link || `/${category.slug}`}
            className="block w-full h-full relative"
            aria-label={`View ${category.name}`}
          >
            <Image
              src={duoImage}
              alt={`${category.name} - Duo View`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={index < 3}
              className="object-contain object-center group-hover:scale-105 transition-transform duration-500 ease-out"
            />
          </Link>

          {/* Top-Right White Pill Badge (Matches Reference: White Capsule with Category Tag) */}
          <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md rounded-xl px-3 py-1.5 flex items-center justify-center shadow-sm border border-black/5 pointer-events-none z-10">
            <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-zinc-800 leading-none mt-[1px]">
              {category.tag}
            </span>
          </div>
        </div>

        {/* 2. Text Content Area */}
        <div className="pt-3 sm:pt-4">
          <Link href={category.link || `/${category.slug}`}>
            <h3 className="text-[15px] sm:text-[16px] font-bold text-zinc-900 group-hover:text-[#ed2690] transition-colors leading-snug line-clamp-1">
              {category.name}
            </h3>
          </Link>

          <p className="text-[11px] sm:text-[12px] text-slate-500 leading-relaxed line-clamp-2 mt-1 font-normal">
            {category.description}
          </p>
        </div>
      </div>

      {/* 3. Card Footer (Matches Reference: Hairline Divider + Pink Link with ↗ + Muted Count) */}
      <div className="pt-2">
        <div className="border-t border-slate-100 mb-2.5" />
        <div className="flex items-center justify-between gap-2">
          <InquireButton
            href={category.link || `/${category.slug}`}
            text="Explore"
            size="sm"
            variant="pink"
          />
          <span className="text-slate-400 font-medium text-[10px] sm:text-[11px]">
            {category.productCount} Products
          </span>
        </div>
      </div>
    </div>
  );
}
