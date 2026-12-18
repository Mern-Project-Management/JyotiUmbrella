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
  FileText,
  Inbox,
  Info,
  Factory,
  Building2,
} from "lucide-react";

export const ABOUT_SECTIONS: { key: string; slug: string; label: string }[] = [
  { key: "banner", slug: "banner", label: "Banner" },
  { key: "overview", slug: "overview", label: "About Overview" },
  { key: "counter", slug: "counter", label: "Counter Stats" },
  { key: "purposePillars", slug: "purpose-pillars", label: "Purpose & Pillars" },
  { key: "historyHeader", slug: "history-header", label: "History Header" },
  { key: "historyYears", slug: "history-years", label: "History Years" },
  { key: "network", slug: "network", label: "Our Network" },
  { key: "locations", slug: "locations", label: "Map Locations" },
];

export const MANUFACTURING_SECTIONS: { key: string; slug: string; label: string }[] = [
  { key: "banner", slug: "banner", label: "Banner" },
  { key: "facilityCapabilities", slug: "facility-capabilities", label: "Facility Capabilities" },
  { key: "materialSelection", slug: "material-selection", label: "Material Selection" },
  { key: "manufacturingTimeline", slug: "manufacturing-timeline", label: "Manufacturing Timeline" },
  { key: "qualityControl", slug: "quality-control", label: "Quality Control" },
  { key: "productionCapacity", slug: "production-capacity", label: "Production Capacity" },
];

export const CORPORATE_SECTIONS: { key: string; slug: string; label: string }[] = [
  { key: "banner", slug: "banner", label: "Banner" },
  { key: "portfolio", slug: "portfolio", label: "Portfolio Showcase" },
  { key: "inquiryForm", slug: "inquiry-form", label: "Inquiry Form" },
  { key: "testimonials", slug: "testimonials", label: "Testimonials" },
  { key: "faqs", slug: "faqs", label: "FAQs" },
];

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
  const [homeDropdownOpen, setHomeDropdownOpen] = useState(
    pathname.startsWith("/dashboard/home")
  );
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(
    pathname.startsWith("/dashboard/about")
  );
  const [mfgDropdownOpen, setMfgDropdownOpen] = useState(
    pathname.startsWith("/dashboard/manufacturing")
  );
  const [corpDropdownOpen, setCorpDropdownOpen] = useState(
    pathname.startsWith("/dashboard/corporate")
  );

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/login");
  };

  const pageTitle =
    pathname === "/dashboard"
      ? "Dashboard"
      : pathname === "/dashboard/inquiries"
      ? "Inquiries"
      : pathname.split("/").pop()?.replace(/-/g, " ") || "Dashboard";

  return (
    <div className="min-h-screen bg-[#f8fafc] text-zinc-900">
      {/* Fixed Clean White Sidebar */}
      <aside
        data-lenis-prevent="true"
        className="w-full lg:fixed lg:inset-y-0 lg:left-0 lg:w-60 overflow-y-auto scrollbar-none bg-white text-zinc-800 flex flex-col justify-between z-40 border-r border-zinc-200/80"
      >
        <div className="p-4">
          {/* Brand Logo */}
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-zinc-100">
            <div className="flex items-center gap-2">
              <span className="text-base font-black tracking-tight text-zinc-900">
                Jyoti<span className="text-[#ed2690]">CMS</span>
              </span>
              <span className="px-2 py-0.5 rounded-full bg-pink-50 border border-pink-200 text-[#ed2690] text-[9px] font-bold uppercase tracking-wider">
                Admin
              </span>
            </div>
          </div>

          <nav className="space-y-4">
            {/* MAIN */}
            <div className="space-y-1">
              <span className="px-2.5 text-[10px] font-bold uppercase tracking-widest text-[#ed2690] block mb-1.5">
                • Main
              </span>
              <Link
                href="/dashboard"
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                  pathname === "/dashboard"
                    ? "bg-[#ed2690] text-white shadow-sm shadow-[#ed2690]/25"
                    : "text-zinc-600 hover:bg-pink-50/70 hover:text-[#ed2690]"
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </Link>

              <Link
                href="/dashboard/inquiries"
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                  pathname === "/dashboard/inquiries"
                    ? "bg-[#ed2690] text-white shadow-sm shadow-[#ed2690]/25"
                    : "text-zinc-600 hover:bg-pink-50/70 hover:text-[#ed2690]"
                }`}
              >
                <Inbox className="w-4 h-4" />
                Inquiries
              </Link>
            </div>

            {/* WEBSITE SECTIONS */}
            <div className="space-y-1">
              <span className="px-2.5 text-[10px] font-bold uppercase tracking-widest text-[#ed2690] block mb-1.5">
                • Website Sections
              </span>

              <div>
                <button
                  type="button"
                  onClick={() => setHomeDropdownOpen(!homeDropdownOpen)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-zinc-700 hover:bg-zinc-100 transition-all cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <Home className="w-4 h-4 text-[#ed2690]" />
                    Home
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-zinc-400 transition-transform duration-200 ${
                      homeDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {homeDropdownOpen && (
                  <div className="mt-1 ml-3 pl-3 border-l border-zinc-200 space-y-0.5">
                    {HOME_SECTIONS.map((sec) => {
                      const href = `/dashboard/home/${sec.slug}`;
                      const isSelected = pathname === href;
                      const isEnabled = content[sec.key]?.enabled !== false;
                      return (
                        <Link
                          key={sec.key}
                          href={href}
                          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[11.5px] transition-all ${
                            isSelected
                              ? "bg-pink-50 text-[#ed2690] font-bold"
                              : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 font-medium"
                          }`}
                        >
                          <span className="truncate">{sec.label}</span>
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                              isEnabled ? "bg-emerald-500" : "bg-zinc-300"
                            }`}
                          />
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              <Link
                href="/dashboard/home/blogs"
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                  pathname === "/dashboard/home/blogs"
                    ? "bg-[#ed2690] text-white shadow-sm shadow-[#ed2690]/25"
                    : "text-zinc-600 hover:bg-pink-50/70 hover:text-[#ed2690]"
                }`}
              >
                <FileText className="w-4 h-4" />
                Blogs &amp; SEO
              </Link>

              {/* About Us Dropdown */}
              <div>
                <button
                  type="button"
                  onClick={() => setAboutDropdownOpen(!aboutDropdownOpen)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-zinc-700 hover:bg-zinc-100 transition-all cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <Info className="w-4 h-4 text-[#ed2690]" />
                    About Us
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-zinc-400 transition-transform duration-200 ${
                      aboutDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {aboutDropdownOpen && (
                  <div className="mt-1 ml-3 pl-3 border-l border-zinc-200 space-y-0.5">
                    {ABOUT_SECTIONS.map((sec) => {
                      const href = `/dashboard/about/${sec.slug}`;
                      const isSelected = pathname === href;
                      return (
                        <Link
                          key={sec.key}
                          href={href}
                          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[11.5px] transition-all ${
                            isSelected
                              ? "bg-pink-50 text-[#ed2690] font-bold"
                              : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 font-medium"
                          }`}
                        >
                          <span className="truncate">{sec.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Manufacturing Dropdown */}
              <div>
                <button
                  type="button"
                  onClick={() => setMfgDropdownOpen(!mfgDropdownOpen)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-semibold transition-all cursor-pointer ${
                    pathname.startsWith("/dashboard/manufacturing")
                      ? "bg-pink-50/70 text-[#ed2690]"
                      : "text-zinc-700 hover:bg-zinc-100"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Factory className="w-4 h-4 text-[#ed2690]" />
                    Manufacturing
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-zinc-400 transition-transform duration-200 ${
                      mfgDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {mfgDropdownOpen && (
                  <div className="mt-1 ml-3 pl-3 border-l border-zinc-200 space-y-0.5">
                    {MANUFACTURING_SECTIONS.map((sec) => {
                      const href = `/dashboard/manufacturing/${sec.slug}`;
                      const isSelected = pathname === href;
                      return (
                        <Link
                          key={sec.key}
                          href={href}
                          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[11.5px] transition-all ${
                            isSelected
                              ? "bg-pink-50 text-[#ed2690] font-bold"
                              : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 font-medium"
                          }`}
                        >
                          <span className="truncate">{sec.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Corporate Solutions Dropdown */}
              <div>
                <button
                  type="button"
                  onClick={() => setCorpDropdownOpen(!corpDropdownOpen)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-semibold transition-all cursor-pointer ${
                    pathname.startsWith("/dashboard/corporate")
                      ? "bg-pink-50/70 text-[#ed2690]"
                      : "text-zinc-700 hover:bg-zinc-100"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Building2 className="w-4 h-4 text-[#ed2690]" />
                    Corporate Solutions
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-zinc-400 transition-transform duration-200 ${
                      corpDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {corpDropdownOpen && (
                  <div className="mt-1 ml-3 pl-3 border-l border-zinc-200 space-y-0.5">
                    {CORPORATE_SECTIONS.map((sec) => {
                      const href = `/dashboard/corporate/${sec.slug}`;
                      const isSelected = pathname === href;
                      return (
                        <Link
                          key={sec.key}
                          href={href}
                          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[11.5px] transition-all ${
                            isSelected
                              ? "bg-pink-50 text-[#ed2690] font-bold"
                              : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 font-medium"
                          }`}
                        >
                          <span className="truncate">{sec.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </nav>
        </div>

        {/* Bottom Admin Profile Card */}
        <div className="p-3.5 border-t border-zinc-100">
          <div className="p-2.5 rounded-xl bg-zinc-50 border border-zinc-200/70 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-[#ed2690] text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                JU
              </div>
              <div className="min-w-0">
                <span className="text-[11px] font-bold text-zinc-900 block truncate">
                  Super Admin
                </span>
                <span className="text-[10px] text-zinc-500 block truncate">
                  {userEmail}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              title="Logout"
              className="w-7 h-7 rounded-lg hover:bg-red-50 text-zinc-400 hover:text-red-500 flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content with Brand Pink Top Header Bar */}
      <div className="lg:ml-60 min-h-screen flex flex-col">
        <header className="sticky top-0 z-30 bg-gradient-to-r from-[#ed2690] to-[#d41c7d] text-white px-6 lg:px-8 py-3 flex items-center justify-between shadow-sm">
          <span className="text-sm font-bold capitalize tracking-wide">
            {pageTitle}
          </span>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-[11px] font-semibold text-white transition-colors"
            >
              <ExternalLink className="w-3 h-3" />
              Live Site
            </Link>
            <span className="hidden sm:inline-block px-3 py-1 rounded-lg bg-white/15 text-[11px] font-medium text-white">
              {userEmail}
            </span>
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-5xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
