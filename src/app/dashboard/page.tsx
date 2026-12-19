"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Loader2,
  Package,
  Inbox,
  Building2,
  MapPin,
  ArrowUpRight,
  Layers,
  FileText,
  Clock,
} from "lucide-react";
import DashboardShell, { HOME_SECTIONS } from "@/components/dashboard/DashboardShell";

interface InquirySummary {
  _id: string;
  name?: string;
  contactName?: string;
  companyName?: string;
  email?: string;
  source?: string;
  createdAt?: string;
}

export default function DashboardOverviewPage() {
  const router = useRouter();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [userEmail, setUserEmail] = useState("");
  const [content, setContent] = useState<Record<string, { enabled?: boolean; title?: string }> | null>(null);
  const [stats, setStats] = useState({
    products: 0,
    inquiries: 0,
    corporateInquiries: 0,
    locations: 0,
  });
  const [recentActivity, setRecentActivity] = useState<InquirySummary[]>([]);

  useEffect(() => {
    async function init() {
      try {
        const authRes = await fetch("/api/auth/me");
        if (!authRes.ok) {
          router.replace("/login");
          return;
        }
        const authData = await authRes.json();
        setUserEmail(authData.user?.email || "Admin");

        const [contentRes, prodRes, inqRes, corpInqRes, locRes] = await Promise.all([
          fetch("/api/home-content"),
          fetch("/api/products"),
          fetch("/api/inquiries"),
          fetch("/api/corporate-inquiries"),
          fetch("/api/locations"),
        ]);

        if (contentRes.ok) setContent(await contentRes.json());
        const prods = prodRes.ok ? await prodRes.json() : [];
        const inqs = inqRes.ok ? await inqRes.json() : [];
        const corpInqs = corpInqRes.ok ? await corpInqRes.json() : [];
        const locs = locRes.ok ? await locRes.json() : [];

        setStats({
          products: Array.isArray(prods) ? prods.length : 0,
          inquiries: Array.isArray(inqs) ? inqs.length : 0,
          corporateInquiries: Array.isArray(corpInqs) ? corpInqs.length : 0,
          locations: Array.isArray(locs) ? locs.length : 0,
        });

        const combined: InquirySummary[] = [
          ...(Array.isArray(corpInqs)
            ? corpInqs.slice(0, 4).map((x: InquirySummary) => ({ ...x, source: "Corporate Quote" }))
            : []),
          ...(Array.isArray(inqs)
            ? inqs.slice(0, 4).map((x: InquirySummary) => ({ ...x, source: x.source || "General Inquiry" }))
            : []),
        ].sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());

        setRecentActivity(combined.slice(0, 5));
      } catch {
        router.replace("/login");
      } finally {
        setCheckingAuth(false);
      }
    }
    init();
  }, [router]);

  if (checkingAuth || !content) {
    return (
      <div className="min-h-screen bg-[#f8fafc] dark:bg-zinc-950 flex items-center justify-center">
        <Loader2 className="w-7 h-7 animate-spin text-[#ed2690]" />
      </div>
    );
  }

  const enabledCount = HOME_SECTIONS.filter((s) => content[s.key]?.enabled !== false).length;
  const maxStat = Math.max(stats.products, stats.inquiries, stats.corporateInquiries, stats.locations, 1);

  const kpiCards = [
    {
      label: "Total Products",
      value: stats.products,
      icon: <Package className="w-4 h-4 text-[#ed2690]" />,
      href: "/products",
      sub: "Catalog items",
    },
    {
      label: "General Inquiries",
      value: stats.inquiries,
      icon: <Inbox className="w-4 h-4 text-blue-600" />,
      href: "/dashboard/inquiries",
      sub: "Website submissions",
    },
    {
      label: "Corporate Quotes",
      value: stats.corporateInquiries,
      icon: <Building2 className="w-4 h-4 text-emerald-600" />,
      href: "/dashboard/corporate/inquiry-form",
      sub: "OEM & bulk requests",
    },
    {
      label: "Map Depots",
      value: stats.locations,
      icon: <MapPin className="w-4 h-4 text-amber-600" />,
      href: "/dashboard/about/locations",
      sub: "Active India hubs",
    },
  ];

  const chartData = [
    { label: "Products", value: stats.products, color: "#ed2690" },
    { label: "Depots", value: stats.locations, color: "#f59e0b" },
    { label: "Inquiries", value: stats.inquiries, color: "#2563eb" },
    { label: "Corp Quotes", value: stats.corporateInquiries, color: "#10b981" },
  ];

  return (
    <DashboardShell userEmail={userEmail} content={content}>
      <div className="space-y-6">
        {/* Welcome Banner */}
        <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-pink-50 dark:bg-pink-950/40 border border-pink-200 dark:border-pink-800/50 text-[#ed2690] text-[10px] font-bold uppercase tracking-wider mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              JyotiCMS Live
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
              Welcome back, {userEmail.split("@")[0]}
            </h1>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              {enabledCount} of {HOME_SECTIONS.length} home sections active • Real-time MongoDB sync
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/dashboard/inquiries"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-900 dark:bg-zinc-800 hover:bg-[#ed2690] text-white text-xs font-semibold transition-colors"
            >
              <Inbox className="w-3.5 h-3.5" />
              View Inquiries
            </Link>
            <Link
              href="/dashboard/corporate/inquiry-form"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#ed2690] hover:bg-[#d41e7f] text-white text-xs font-semibold transition-colors"
            >
              <Building2 className="w-3.5 h-3.5" />
              Corporate Quotes
            </Link>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpiCards.map((card) => (
            <Link
              key={card.label}
              href={card.href}
              className="group rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 p-5 hover:border-[#ed2690]/40 hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  {card.label}
                </span>
                <div className="w-8 h-8 rounded-xl bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center">
                  {card.icon}
                </div>
              </div>
              <div className="text-2xl font-extrabold text-zinc-900 dark:text-zinc-100">
                {card.value}
              </div>
              <div className="mt-1 flex items-center justify-between text-[11px] text-zinc-400">
                <span>{card.sub}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#ed2690] transition-opacity" />
              </div>
            </Link>
          ))}
        </div>

        {/* Analytics Chart + Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Bar Chart */}
          <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  Content & Lead Overview
                </h2>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  Live counts from MongoDB collections
                </p>
              </div>
              <Layers className="w-4 h-4 text-zinc-400" />
            </div>
            <div className="space-y-3.5 pt-2">
              {chartData.map((bar) => (
                <div key={bar.label} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-zinc-700 dark:text-zinc-300">{bar.label}</span>
                    <span className="font-bold text-zinc-900 dark:text-zinc-100">{bar.value}</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.max((bar.value / maxStat) * 100, 6)}%`,
                        backgroundColor: bar.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  Recent Inquiries
                </h2>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  Latest general and corporate quote submissions
                </p>
              </div>
              <Clock className="w-4 h-4 text-zinc-400" />
            </div>
            <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {recentActivity.length === 0 ? (
                <p className="py-8 text-center text-xs text-zinc-400">No recent inquiries yet.</p>
              ) : (
                recentActivity.map((item) => (
                  <div key={item._id} className="py-2.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                        {item.contactName || item.name || "Client"}
                        {item.companyName ? ` • ${item.companyName}` : ""}
                      </p>
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                        {item.email || "—"}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="px-2 py-0.5 rounded-full bg-pink-50 dark:bg-pink-950/40 text-[#ed2690] text-[10px] font-semibold">
                        {item.source}
                      </span>
                      <span className="text-[11px] text-zinc-400">
                        {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "—"}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 p-5 shadow-xs">
          <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 mb-3">Quick Actions</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Manage Blogs & SEO", href: "/dashboard/home/blogs", icon: <FileText className="w-4 h-4 text-[#ed2690]" /> },
              { label: "Map Locations", href: "/dashboard/about/locations", icon: <MapPin className="w-4 h-4 text-amber-600" /> },
              { label: "Manufacturing", href: "/dashboard/manufacturing/banner", icon: <Layers className="w-4 h-4 text-blue-600" /> },
              { label: "Corporate Portfolio", href: "/dashboard/corporate/portfolio", icon: <Building2 className="w-4 h-4 text-emerald-600" /> },
            ].map((act) => (
              <Link
                key={act.href}
                href={act.href}
                className="flex items-center gap-2.5 p-3 rounded-xl border border-zinc-200/80 dark:border-zinc-800 hover:border-[#ed2690]/40 hover:bg-pink-50/30 dark:hover:bg-zinc-800/60 transition-all text-xs font-semibold text-zinc-700 dark:text-zinc-200"
              >
                {act.icon}
                <span className="truncate">{act.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
