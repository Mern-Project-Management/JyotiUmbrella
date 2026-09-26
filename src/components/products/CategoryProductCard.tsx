"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
    <div className="group bg-white rounded-[26px] sm:rounded-[18px] p-4 sm:p-6 border border-zinc-200/80 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between">
      {/* 1. Image Container with Internal Padding & Clean Rounded Corners */}
      <div>
        <div className="relative w-full aspect-[4/3] rounded-[16px] sm:rounded-[12px] overflow-hidden bg-gradient-to-b from-[#eeeaf3] to-[#e4dfea]">
          {/* Main Clickable Image showing the clean DUO View */}
          <Link
            href={`/products/${category.slug}`}
            className="block w-full h-full relative"
            aria-label={`View ${category.name}`}
          >
            <Image
              src={duoImage}
              alt={`${category.name} - Duo View`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={index < 3}
              className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
            />
          </Link>

          {/* Top-Right White Pill Badge (Matches Reference: White Capsule with Category Tag) */}
          <div className="absolute top-3.5 right-3.5 bg-white/95 backdrop-blur-md rounded-full px-4 shadow-sm border border-black/5 pointer-events-none z-10">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-zinc-800">
              {category.tag}
            </span>
          </div>
        </div>

        {/* 2. Text Content Area */}
        <div className="pt-4 sm:pt-5">
          <Link href={`/products/${category.slug}`}>
            <h3 className="text-lg sm:text-xl font-bold text-zinc-900 group-hover:text-[#ed2690] transition-colors leading-snug line-clamp-1">
              {category.name}
            </h3>
          </Link>

          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed line-clamp-2 mt-2 font-normal">
            {category.description}
          </p>
        </div>
      </div>

      {/* 3. Card Footer (Matches Reference: Hairline Divider + Pink Link with ↗ + Muted Count) */}
      <div className="pt-3">
        <div className="border-t border-slate-100 mb-3.5" />
        <div className="flex items-center justify-between text-xs sm:text-sm">
          <Link
            href={`/products/${category.slug}`}
            className="font-bold text-[#ed2690] hover:text-[#c71f7a] inline-flex items-center gap-1 group/btn transition-colors"
          >
            <span>Explore Collection</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </Link>
          <span className="text-slate-400 font-medium text-xs">
            {category.productCount} Products
          </span>
        </div>
      </div>
    </div>
  );
}
