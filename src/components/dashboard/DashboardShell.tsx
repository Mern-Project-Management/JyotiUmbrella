"use client";

import { useState, useRef } from "react";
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
  Menu,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Sun,
  Moon,
  Bell,
  ChevronRight,
  Layers,
  Package,
  Award,
} from "lucide-react";
import { useDashboardTheme } from "./ThemeProvider";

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
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [hoverFlyout, setHoverFlyout] = useState<{ key: string; top: number } | null>(null);
  const flyoutTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openFlyout = (key: string, top: number) => {
    if (flyoutTimerRef.current) clearTimeout(flyoutTimerRef.current);
    setHoverFlyout({ key, top });
  };
  const closeFlyout = () => {
    if (flyoutTimerRef.current) clearTimeout(flyoutTimerRef.current);
    flyoutTimerRef.current = setTimeout(() => setHoverFlyout(null), 150);
  };
  const { theme, toggleTheme } = useDashboardTheme();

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
    <div className="min-h-screen bg-[#f8fafc] dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors">
      {/* Mobile Sidebar Backdrop */}
      {mobileNavOpen && (
        <div
          onClick={() => setMobileNavOpen(false)}
          className="fixed inset-0 z-30 bg-zinc-950/50 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Responsive Sidebar (Drawer on mobile, Collapsible on desktop) */}
      <aside
        data-lenis-prevent="true"
        data-collapsed={collapsed ? "true" : "false"}
        className={`fixed inset-y-0 left-0 overflow-y-auto scrollbar-none bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 flex flex-col justify-between z-40 border-r border-zinc-200/80 dark:border-zinc-800 shadow-xl lg:shadow-none transition-all duration-300 ease-out ${
          collapsed ? "w-64 lg:w-[72px] [&_.sidebar-label]:lg:hidden [&_.sidebar-sub]:lg:hidden" : "w-64 lg:w-60"
        } ${
          mobileNavOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="p-4">
          {/* Brand Logo */}
          <div className={`flex items-center ${collapsed ? "lg:justify-center justify-between" : "justify-between"} pb-4 mb-4 border-b border-zinc-100 dark:border-zinc-800`}>
            <div className="flex items-center gap-2">
              <span className="text-base font-black tracking-tight text-zinc-900 dark:text-zinc-100">
                {collapsed ? <span className="hidden lg:inline">J</span> : null}
                <span className={collapsed ? "lg:hidden" : ""}>
                  Jyoti<span className="text-[#ed2690]">CMS</span>
                </span>
              </span>
              <span className={`${collapsed ? "lg:hidden" : ""} px-2 py-0.5 rounded-full bg-pink-50 border border-pink-200 text-[#ed2690] text-[9px] font-bold uppercase tracking-wider`}>
                Admin
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileNavOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 cursor-pointer"
              aria-label="Close sidebar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {collapsed && (
            <div className="hidden lg:flex flex-col items-center gap-2">
              {[
                { key: "dash", label: "Dashboard", href: "/dashboard", icon: <LayoutDashboard className="w-4 h-4" />, active: pathname === "/dashboard" },
                { key: "inq", label: "Inquiries", href: "/dashboard/inquiries", icon: <Inbox className="w-4 h-4" />, active: pathname === "/dashboard/inquiries" },
                { key: "cats", label: "Categories", href: "/dashboard/catalogue/categories", icon: <Layers className="w-4 h-4" />, active: pathname === "/dashboard/catalogue/categories" },
                { key: "prods", label: "Products", href: "/dashboard/catalogue/products", icon: <Package className="w-4 h-4" />, active: pathname === "/dashboard/catalogue/products" },
                { key: "prod-inq", label: "Product Inquiries", href: "/dashboard/catalogue/inquiries", icon: <Inbox className="w-4 h-4" />, active: pathname === "/dashboard/catalogue/inquiries" },
                { key: "contact-us", label: "Contact Us", href: "/dashboard/contact-us", icon: <Inbox className="w-4 h-4" />, active: pathname === "/dashboard/contact-us" },
                { key: "blogs", label: "Blogs & SEO", href: "/dashboard/home/blogs", icon: <FileText className="w-4 h-4" />, active: pathname === "/dashboard/home/blogs" },
              ].map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  title={item.label}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                    item.active
                      ? "bg-[#ed2690] text-white shadow-sm"
                      : "text-zinc-600 dark:text-zinc-300 hover:bg-pink-50 dark:hover:bg-zinc-800 hover:text-[#ed2690]"
                  }`}
                >
                  {item.icon}
                </Link>
              ))}

              {[
                { key: "home", label: "Home", icon: <Home className="w-4 h-4" />, active: pathname.startsWith("/dashboard/home") && pathname !== "/dashboard/home/blogs", items: HOME_SECTIONS.filter((s) => s.key !== "blogs").map((s) => ({ label: s.label, href: `/dashboard/home/${s.slug}` })) },
                { key: "about", label: "About Us", icon: <Info className="w-4 h-4" />, active: pathname.startsWith("/dashboard/about"), items: ABOUT_SECTIONS.map((s) => ({ label: s.label, href: `/dashboard/about/${s.slug}` })) },
                { key: "mfg", label: "Manufacturing", icon: <Factory className="w-4 h-4" />, active: pathname.startsWith("/dashboard/manufacturing"), items: MANUFACTURING_SECTIONS.map((s) => ({ label: s.label, href: `/dashboard/manufacturing/${s.slug}` })) },
                { key: "corp", label: "Corporate Solutions", icon: <Building2 className="w-4 h-4" />, active: pathname.startsWith("/dashboard/corporate"), items: CORPORATE_SECTIONS.map((s) => ({ label: s.label, href: `/dashboard/corporate/${s.slug}` })) },
              ].map((grp) => (
                <div
                  key={grp.key}
                  className="relative"
                  onMouseEnter={(e) =>
                    openFlyout(grp.key, e.currentTarget.getBoundingClientRect().top)
                  }
                  onMouseLeave={closeFlyout}
                >
                  <button
                    type="button"
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                      grp.active
                        ? "bg-pink-50 dark:bg-pink-950/40 text-[#ed2690]"
                        : "text-zinc-600 dark:text-zinc-300 hover:bg-pink-50 dark:hover:bg-zinc-800 hover:text-[#ed2690]"
                    }`}
                    title={grp.label}
                  >
                    {grp.icon}
                  </button>
                </div>
              ))}
            </div>
          )}

          <nav className={`space-y-4 ${collapsed ? "lg:hidden" : ""}`}>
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
              <Link
                href="/dashboard/catalogue/categories"
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                  pathname === "/dashboard/catalogue/categories"
                    ? "bg-[#ed2690] text-white shadow-sm shadow-[#ed2690]/25"
                    : "text-zinc-600 hover:bg-pink-50/70 hover:text-[#ed2690]"
                }`}
              >
                <Layers className="w-4 h-4" />
                Categories
              </Link>
              <Link
                href="/dashboard/catalogue/products"
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                  pathname === "/dashboard/catalogue/products"
                    ? "bg-[#ed2690] text-white shadow-sm shadow-[#ed2690]/25"
                    : "text-zinc-600 hover:bg-pink-50/70 hover:text-[#ed2690]"
                }`}
              >
                <Package className="w-4 h-4" />
                Products
              </Link>
              <Link
                href="/dashboard/catalogue/inquiries"
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                  pathname === "/dashboard/catalogue/inquiries"
                    ? "bg-[#ed2690] text-white shadow-sm shadow-[#ed2690]/25"
                    : "text-zinc-600 hover:bg-pink-50/70 hover:text-[#ed2690]"
                }`}
              >
                <Inbox className="w-4 h-4" />
                Product Inquiries
              </Link>
              <Link
                href="/dashboard/contact-us"
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                  pathname === "/dashboard/contact-us"
                    ? "bg-[#ed2690] text-white shadow-sm shadow-[#ed2690]/25"
                    : "text-zinc-600 hover:bg-pink-50/70 hover:text-[#ed2690]"
                }`}
              >
                <Inbox className="w-4 h-4" />
                Contact Us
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

      {collapsed && hoverFlyout && (() => {
        const groups = [
          { key: "home", label: "Home", items: HOME_SECTIONS.filter((s) => s.key !== "blogs").map((s) => ({ label: s.label, href: `/dashboard/home/${s.slug}` })) },
          { key: "about", label: "About Us", items: ABOUT_SECTIONS.map((s) => ({ label: s.label, href: `/dashboard/about/${s.slug}` })) },
          { key: "mfg", label: "Manufacturing", items: MANUFACTURING_SECTIONS.map((s) => ({ label: s.label, href: `/dashboard/manufacturing/${s.slug}` })) },
          { key: "corp", label: "Corporate Solutions", items: CORPORATE_SECTIONS.map((s) => ({ label: s.label, href: `/dashboard/corporate/${s.slug}` })) },
        ];
        const grp = groups.find((g) => g.key === hoverFlyout.key);
        if (!grp) return null;
        const clampedTop =
          typeof window !== "undefined"
            ? Math.max(16, Math.min(hoverFlyout.top, window.innerHeight - 280))
            : hoverFlyout.top;
        return (
          <div
            data-lenis-prevent="true"
            onMouseEnter={() => openFlyout(hoverFlyout.key, hoverFlyout.top)}
            onMouseLeave={closeFlyout}
            style={{ top: clampedTop }}
            className="hidden lg:block fixed left-[68px] pl-2 z-50"
          >
            <div
              style={{ maxHeight: `calc(100vh - ${clampedTop}px - 16px)` }}
              className="w-56 flex flex-col rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl p-2"
            >
              <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#ed2690] border-b border-zinc-100 dark:border-zinc-800 mb-1 shrink-0">
                {grp.label}
              </div>
              <div className="overflow-y-auto custom-scrollbar space-y-0.5 pr-1">
                {grp.items.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    onClick={() => setHoverFlyout(null)}
                    className={`block px-3 py-1.5 rounded-lg text-xs transition-colors ${
                      pathname === sub.href
                        ? "bg-pink-50 dark:bg-pink-950/40 text-[#ed2690] font-bold"
                        : "text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800"
                    }`}
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        );
      })()}

      {/* Main Content with Brand Pink Top Header Bar */}
      <div className={`${collapsed ? "lg:ml-[72px]" : "lg:ml-60"} min-h-screen flex flex-col transition-all duration-300`}>
        <header className="sticky top-0 z-20 bg-gradient-to-r from-[#ed2690] via-[#e01e84] to-[#c81874] text-white px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3 shadow-md shadow-[#ed2690]/15">
  <div className="flex items-center gap-2.5 min-w-0">
    <button
      type="button"
      onClick={() => setMobileNavOpen(true)}
      className="lg:hidden p-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white cursor-pointer shrink-0"
      aria-label="Open sidebar"
    >
      <Menu className="w-4 h-4" />
    </button>
    <button
      type="button"
      onClick={() => setCollapsed((c) => !c)}
      className="hidden lg:inline-flex p-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white cursor-pointer shrink-0"
      aria-label="Toggle sidebar"
      title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
    >
      {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
    </button>
    <div className="flex items-center gap-1.5 min-w-0">
      <Link href="/dashboard" className="hidden sm:inline text-xs text-white/75 hover:text-white font-medium">
        Dashboard
      </Link>
      {pathname !== "/dashboard" && (
        <ChevronRight className="hidden sm:inline w-3.5 h-3.5 text-white/60 shrink-0" />
      )}
      <span className="text-sm font-bold capitalize tracking-wide truncate">
        {pageTitle}
      </span>
    </div>
  </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-[11px] font-semibold text-white transition-colors cursor-pointer"
              title="Quick Jump"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Quick Jump</span>
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <Link
              href="/dashboard/inquiries"
              className="relative p-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white transition-colors"
              title="Inquiries"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-emerald-300" />
            </Link>
            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-[11px] font-semibold text-white transition-colors"
            >
              <ExternalLink className="w-3 h-3" />
              Live Site
            </Link>
            <span className="hidden sm:inline-block px-3 py-1 rounded-lg bg-white/15 text-[11px] font-medium text-white">
              {userEmail}
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="max-w-6xl mx-auto">{children}</div>
        </main>
      </div>

      {searchOpen && (
        <div
          onClick={() => setSearchOpen(false)}
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-zinc-950/50 backdrop-blur-xs p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-2.5 px-4 py-3 border-b border-zinc-100 dark:border-zinc-800">
              <Search className="w-4 h-4 text-zinc-400" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Jump to any admin section..."
                className="flex-1 bg-transparent text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1 rounded text-zinc-400 hover:text-zinc-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto p-2 space-y-0.5">
              {[
                { label: "Dashboard Overview", href: "/dashboard" },
                { label: "Inquiries", href: "/dashboard/inquiries" },
                ...HOME_SECTIONS.map((s) => ({ label: `Home — ${s.label}`, href: `/dashboard/home/${s.slug}` })),
                ...ABOUT_SECTIONS.map((s) => ({ label: `About Us — ${s.label}`, href: `/dashboard/about/${s.slug}` })),
                ...MANUFACTURING_SECTIONS.map((s) => ({ label: `Manufacturing — ${s.label}`, href: `/dashboard/manufacturing/${s.slug}` })),
                ...CORPORATE_SECTIONS.map((s) => ({ label: `Corporate — ${s.label}`, href: `/dashboard/corporate/${s.slug}` })),
              ]
                .filter((item) =>
                  item.label.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:bg-pink-50 dark:hover:bg-zinc-800 hover:text-[#ed2690]"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-3.5 h-3.5 opacity-50" />
                  </Link>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
