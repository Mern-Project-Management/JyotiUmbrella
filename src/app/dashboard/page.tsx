"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2, Sparkles } from "lucide-react";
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
      <div className="min-h-screen bg-[#f5f2f8] flex items-center justify-center">
        <Loader2 className="w-7 h-7 animate-spin text-[#ed2690]" />
      </div>
    );
  }

  const enabledCount = HOME_SECTIONS.filter(
    (s) => content[s.key]?.enabled !== false
  ).length;

  return (
    <DashboardShell userEmail={userEmail} content={content}>
      <div className="mb-8">
        <h1 className="text-2xl font-black text-zinc-900 tracking-tight">
          Dashboard Overview
        </h1>
        <p className="text-xs text-zinc-500 mt-0.5">
          Select any Home section from the sidebar or below to edit its content.
        </p>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-zinc-200/80 p-5 shadow-xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
              Active Home Sections
            </span>
            <p className="text-3xl font-black text-zinc-900 mt-1">
              {enabledCount} / {HOME_SECTIONS.length}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-zinc-200/80 p-5 shadow-xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
              Seeded Products
            </span>
            <p className="text-3xl font-black text-[#ed2690] mt-1">25</p>
          </div>
          <div className="bg-white rounded-2xl border border-zinc-200/80 p-5 shadow-xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
              Active Brands
            </span>
            <p className="text-3xl font-black text-zinc-900 mt-1">3</p>
          </div>
        </div>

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
