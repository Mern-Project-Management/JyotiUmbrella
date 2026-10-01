"use client";

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  variant?: "default" | "light";
}

export default function Breadcrumbs({ items, variant = "default" }: BreadcrumbsProps) {
  // Prevent duplicate 'Home' if first item is already 'Home'
  const displayItems = items.filter(
    (item, idx) => !(idx === 0 && item.label.trim().toLowerCase() === "home")
  );

  if (variant === "light") {
    return (
      <nav aria-label="Breadcrumb">
        <ol className="flex items-center flex-wrap gap-2 text-xs">
          <li>
            <Link
              href="/"
              className="flex items-center gap-2 text-white hover:text-white transition-colors"
            >
              {/* <Home className="w-4 h-4" /> */}
              <span className="font-medium">Home</span>
            </Link>
          </li>
          {displayItems.map((item, index) => (
            <li key={index} className="flex items-center gap-2">
              <ChevronRight className="w-4 h-4 text-white/60" />
              {item.href ? (
                <Link
                  href={item.href}
                  className="text-white hover:text-white/80 transition-colors drop-shadow-sm"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="text-[#ec2991] font-medium drop-shadow-sm">
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    );
  }

  return (
    <nav
      aria-label="Breadcrumb"
      className="bg-gradient-to-r from-zinc-50 to-zinc-100 border-b border-zinc-200"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-6">
        <ol className="flex items-center flex-wrap gap-2 text-sm">
          <li>
            <Link
              href="/"
              className="flex items-center gap-2 text-zinc-600 hover:text-[#ed2690] transition-colors"
            >
              <Home className="w-4 h-4" />
              <span className="font-[13px]">Home</span>
            </Link>
          </li>
          {items.map((item, index) => (
            <li key={index} className="flex items-center gap-2">
              <ChevronRight className="w-4 h-4 text-zinc-400" />
              {item.href ? (
                <Link
                  href={item.href}
                  className="text-zinc-600 hover:text-[#ed2690] transition-colors font-medium"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="text-zinc-900 font-semibold">
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
