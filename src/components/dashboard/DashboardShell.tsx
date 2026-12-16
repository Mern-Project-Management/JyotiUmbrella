"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Home,
  ChevronDown,
  LogOut,
  ExternalLink,
} from "lucide-react";

export const HOME_SECTIONS: { key: string; slug: string; label: string }[] = [
  { key: "hero", slug: "hero", label: "Hero Section" },
  { key: "whoWeAre", slug: "who-we-are", label: "Who We Are" },
  { key: "productCategories", slug: "product-categories", label: "Product Categories" },
  { key: "ourBrands", slug: "our-brands", label: "Our Brands" },
  { key: "brandHighlights", slug: "brand-highlights", label: "Brand Highlights" },
  { key: "featureProducts", slug: "feature-products", label: "Feature Products" },
  { key: "testimonials", slug: "testimonials", label: "Testimonials" },
  { key: "whyChooseUs", slug: "why-choose-us", label: "Why Choose Us" },
  { key: "cta", slug: "cta", label: "CTA Section" },
  { key: "blogs", slug: "blogs", label: "Blogs Section" },
];

interface DashboardShellProps {
  userEmail: string;
  content: Record<string, { enabled?: boolean }>;
  children: React.ReactNode;
}

export default function DashboardShell({
  userEmail,
  content,
  children,
}: DashboardShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [homeDropdownOpen, setHomeDropdownOpen] = useState(true);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/login");
  };

  return (
    <div className="min-h-screen bg-[#f5f2f8] text-zinc-900 flex flex-col lg:flex-row">
      {/* Sticky Sidebar */}
      <aside
        data-lenis-prevent="true"
        className="w-full lg:w-60 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto scrollbar-none bg-zinc-950 text-white flex flex-col justify-between shrink-0"
      >
        <div className="p-5">
          <div className="flex items-center justify-between pb-5 mb-5 border-b border-zinc-800">
            <div>
              <span className="text-base font-black tracking-wider text-white">
                JYOTI <span className="text-[#ed2690]">CMS</span>
              </span>
              <p className="text-[11px] text-zinc-400 truncate max-w-[180px]">
                {userEmail}
              </p>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-[#ed2690]/20 text-[#ed2690] text-[10px] font-bold">
              Admin
            </span>
          </div>

          <nav className="space-y-1.5">
            <Link
              href="/dashboard"
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                pathname === "/dashboard"
                  ? "bg-[#ed2690] text-white shadow-md shadow-[#ed2690]/20"
                  : "text-zinc-300 hover:bg-zinc-900 hover:text-white"
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Overview
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setHomeDropdownOpen(!homeDropdownOpen)}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold text-zinc-200 hover:bg-zinc-900 transition-all cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <Home className="w-4 h-4 text-[#ed2690]" />
                  Home
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-zinc-400 transition-transform duration-200 ${
                    homeDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {homeDropdownOpen && (
                <div className="mt-1 ml-3 pl-3 border-l border-zinc-800 space-y-1">
                  {HOME_SECTIONS.map((sec) => {
                    const href = `/dashboard/home/${sec.slug}`;
                    const isSelected = pathname === href;
                    const isEnabled = content[sec.key]?.enabled !== false;
                    return (
                      <Link
                        key={sec.key}
                        href={href}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-[11.5px] font-medium transition-all ${
                          isSelected
                            ? "bg-zinc-800 text-white font-bold"
                            : "text-zinc-400 hover:text-white hover:bg-zinc-900/70"
                        }`}
                      >
                        <span className="truncate">{sec.label}</span>
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 ${
                            isEnabled ? "bg-emerald-400" : "bg-zinc-600"
                          }`}
                          title={isEnabled ? "Visible" : "Hidden"}
                        />
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>
        </div>

        <div className="p-5 border-t border-zinc-800 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-xs font-bold text-zinc-200 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            View Live Home
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-xs font-bold text-red-400 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content (uses single page scroller) */}
      <main className="flex-1 p-6 lg:p-10">
        <div className="max-w-4xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
