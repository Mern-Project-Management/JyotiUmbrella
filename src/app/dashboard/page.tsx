"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2, Sparkles, Package, Layers, FileText, Inbox, ArrowUpRight } from "lucide-react";
import DashboardShell, { HOME_SECTIONS } from "@/components/dashboard/DashboardShell";

export default function DashboardOverviewPage() {
  const router = useRouter();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [userEmail, setUserEmail] = useState("");
  const [content, setContent] = useState<Record<string, { enabled?: boolean; title?: string }> | null>(null);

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

        const contentRes = await fetch("/api/home-content");
        if (contentRes.ok) {
          setContent(await contentRes.json());
        }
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
      <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center">
        <Loader2 className="w-7 h-7 animate-spin text-[#ed2690]" />
      </div>
    );
  }

  const enabledCount = HOME_SECTIONS.filter(
    (s) => content[s.key]?.enabled !== false
  ).length;

  return (
    <DashboardShell userEmail={userEmail} content={content}>
      <div className="space-y-6">
        {/* Hero Welcome Card */}
        <div className="rounded-2xl bg-gradient-to-r from-pink-50/90 via-white to-white border border-pink-100 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-pink-200 text-[#ed2690] text-[10px] font-bold uppercase tracking-wider mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Jyoti Live System
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-zinc-900 tracking-tight">
              Jyoti Overview &amp; Analytics
            </h1>
            <p className="text-xs text-zinc-500 mt-1">
              Manage dynamic Home Page sections, blog articles, and incoming wholesale inquiries.
            </p>
          </div>
          <Link
            href="/dashboard/inquiries"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#ed2690] hover:bg-zinc-900 text-white text-xs font-bold transition-colors shrink-0 self-start sm:self-center"
          >
            <Inbox className="w-4 h-4" />
            View Inquiries
          </Link>
        </div>

        {/* 4 Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-zinc-200/80 p-5 shadow-xs flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="w-9 h-9 rounded-xl bg-pink-50 text-[#ed2690] flex items-center justify-center">
                <Layers className="w-4 h-4" />
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                Active
              </span>
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                Home Sections
              </span>
              <p className="text-2xl font-black text-zinc-900 mt-0.5">
                {enabledCount} / {HOME_SECTIONS.length}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-zinc-200/80 p-5 shadow-xs flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <Package className="w-4 h-4" />
              </span>
              <span className="px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[10px] font-bold">
                Catalog
              </span>
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                Seeded Products
              </span>
              <p className="text-2xl font-black text-zinc-900 mt-0.5">25</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-zinc-200/80 p-5 shadow-xs flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <FileText className="w-4 h-4" />
              </span>
              <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold">
                Published
              </span>
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                Blog Articles
              </span>
              <p className="text-2xl font-black text-zinc-900 mt-0.5">3</p>
            </div>
          </div>

          <Link
            href="/dashboard/inquiries"
            className="bg-white rounded-2xl border border-zinc-200/80 p-5 shadow-xs hover:border-[#ed2690] transition-colors flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Inbox className="w-4 h-4" />
              </span>
              <ArrowUpRight className="w-4 h-4 text-zinc-400" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                Inquiries
              </span>
              <p className="text-sm font-bold text-[#ed2690] mt-1">
                Manage Inquiries →
              </p>
            </div>
          </Link>
        </div>

        {/* Home Page Sections Quick Links */}
        <div className="bg-white rounded-2xl border border-zinc-200/80 p-6 shadow-xs">
          <h2 className="text-sm font-extrabold text-zinc-900 mb-4 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#ed2690]" />
            Home Page Sections
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {HOME_SECTIONS.map((sec) => {
              const data = content[sec.key];
              const isEnabled = data?.enabled !== false;
              return (
                <Link
                  key={sec.key}
                  href={`/dashboard/home/${sec.slug}`}
                  className="text-left p-4 rounded-xl border border-zinc-200/80 hover:border-[#ed2690] hover:bg-pink-50/30 transition-all flex items-center justify-between gap-3"
                >
                  <div>
                    <span className="text-xs font-bold text-zinc-900 block">
                      {sec.label}
                    </span>
                    <span className="text-[11px] text-zinc-500 truncate block max-w-[220px]">
                      {data?.title}
                    </span>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isEnabled
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-zinc-100 text-zinc-500"
                    }`}
                  >
                    {isEnabled ? "Visible" : "Hidden"}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
