"use client";

import { useEffect, useState, useMemo } from "react";
import dynamic from "next/dynamic";
import { useParams, useRouter } from "next/navigation";
import {
  Save,
  Loader2,
  CheckCircle2,
  Eye,
  EyeOff,
  Box,
} from "lucide-react";
import DashboardShell, { HOME_SECTIONS } from "@/components/dashboard/DashboardShell";

const JoditEditor = dynamic(() => import("jodit-react"), { ssr: false });
const UmbrellaPreview3D = dynamic(
  () => import("@/components/canvas/UmbrellaPreview3D"),
  { ssr: false }
);

interface StatItem {
  value: string;
  label: string;
}

interface SectionConfig {
  enabled: boolean;
  eyebrow?: string;
  badge: string;
  title: string;
  subtitle: string;
  secondarySubtitle?: string;
  modelPath?: string;
  modelColor?: string;
  stats?: StatItem[];
  ctaText: string;
  ctaLink: string;
}

export default function DashboardHomeSectionPage() {
  const params = useParams<{ section: string }>();
  const router = useRouter();
  const sectionSlug = params?.section || "";
  const sectionMeta = HOME_SECTIONS.find((s) => s.slug === sectionSlug);

  const [checkingAuth, setCheckingAuth] = useState(true);
  const [userEmail, setUserEmail] = useState("");
  const [content, setContent] = useState<Record<string, SectionConfig> | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");

  const joditConfig = useMemo(
    () => ({
      readonly: false,
      height: 200,
      toolbarAdaptive: false,
      statusbar: false,
      style: {
        fontSize: "13px",
        lineHeight: "1.6",
        color: "#18181b",
      },
      placeholder: "Enter primary description...",
    }),
    []
  );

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

  if (!sectionMeta || !content[sectionMeta.key]) {
    return (
      <DashboardShell userEmail={userEmail} content={content}>
        <div className="bg-white rounded-2xl border border-zinc-200 p-8 text-center">
          <h1 className="text-lg font-bold text-zinc-900">Section not found</h1>
        </div>
      </DashboardShell>
    );
  }

  const key = sectionMeta.key;
  const data = content[key];

  const updateField = (field: keyof SectionConfig, value: unknown) => {
    setContent({
      ...content,
      [key]: {
        ...data,
        [field]: value,
      },
    });
  };

  const updateStat = (idx: number, field: keyof StatItem, value: string) => {
    const nextStats = [...(data.stats || [])];
    nextStats[idx] = { ...nextStats[idx], [field]: value };
    updateField("stats", nextStats);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      if (res.ok) {
        const result = await res.json();
        updateField("modelPath", result.url);
      }
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setSavedMsg("");
    try {
      const res = await fetch("/api/home-content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      if (res.ok) {
        setSavedMsg("Changes saved!");
        setTimeout(() => setSavedMsg(""), 3000);
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardShell userEmail={userEmail} content={content}>
      <div className="mb-6">
        <h1 className="text-xl font-black text-zinc-900 tracking-tight">
          {sectionMeta.label}
        </h1>
        <p className="text-[11px] text-zinc-500 mt-0.5">
          Edit section content and toggle visibility on the live Home Page.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-zinc-200/80 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-4 border-b border-zinc-100">
          <div>
            <span className="text-xs font-bold text-zinc-900 block">
              Section Visibility
            </span>
            <span className="text-[11px] text-zinc-500">
              Toggle whether this section appears on the Home Page.
            </span>
          </div>
          <button
            type="button"
            onClick={() => updateField("enabled", !data.enabled)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
              data.enabled
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-zinc-100 text-zinc-600 border border-zinc-200"
            }`}
          >
            {data.enabled ? (
              <>
                <Eye className="w-3.5 h-3.5" /> Visible
              </>
            ) : (
              <>
                <EyeOff className="w-3.5 h-3.5" /> Hidden
              </>
            )}
          </button>
        </div>

        {key === "whoWeAre" && (
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
              Eyebrow Label
            </label>
            <input
              type="text"
              value={data.eyebrow || ""}
              onChange={(e) => updateField("eyebrow", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50/50 text-[13px] focus:outline-none focus:ring-2 focus:ring-[#ed2690]/30 focus:border-[#ed2690]"
            />
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
              Badge / Tagline
            </label>
            <input
              type="text"
              value={data.badge}
              onChange={(e) => updateField("badge", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50/50 text-[13px] focus:outline-none focus:ring-2 focus:ring-[#ed2690]/30 focus:border-[#ed2690]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
              Section Title
            </label>
            <input
              type="text"
              value={data.title}
              onChange={(e) => updateField("title", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50/50 text-[13px] focus:outline-none focus:ring-2 focus:ring-[#ed2690]/30 focus:border-[#ed2690]"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
            Primary Description
          </label>
          <div className="rounded-xl overflow-hidden border border-zinc-200">
            <JoditEditor
              value={data.subtitle}
              config={joditConfig}
              onBlur={(newContent) => updateField("subtitle", newContent)}
            />
          </div>
        </div>

        {key === "whoWeAre" && (
          <>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                Secondary Description
              </label>
              <textarea
                rows={2}
                value={data.secondarySubtitle || ""}
                onChange={(e) => updateField("secondarySubtitle", e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50/50 text-[13px] focus:outline-none focus:ring-2 focus:ring-[#ed2690]/30 focus:border-[#ed2690]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1.5 flex items-center gap-1.5">
                <Box className="w-3.5 h-3.5 text-[#ed2690]" />
                3D Model / Media File (.glb, .png, .jpg)
              </label>
              <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                <input
                  type="file"
                  accept=".glb,.gltf,.png,.jpg,.jpeg,.webp"
                  onChange={handleFileUpload}
                  disabled={uploading}
                  className="block w-full text-xs text-zinc-600 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-pink-50 file:text-[#ed2690] hover:file:bg-pink-100 cursor-pointer"
                />
                {uploading && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500 shrink-0">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" /> Uploading...
                  </span>
                )}
              </div>

              {data.modelPath && (
                <div className="mt-3 p-3 rounded-xl border border-zinc-200 bg-zinc-50/70 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                      Umbrella Color:
                    </label>
                    <input
                      type="color"
                      value={data.modelColor || "#18181b"}
                      onChange={(e) => updateField("modelColor", e.target.value)}
                      className="w-8 h-8 rounded-lg border border-zinc-200 cursor-pointer"
                    />
                    <span className="text-xs font-mono text-zinc-600">
                      {data.modelColor || "#18181b"}
                    </span>
                  </div>

                  {/\.(png|jpe?g|webp|gif)$/i.test(data.modelPath) ? (
                    <img
                      src={data.modelPath}
                      alt="3D Model Preview"
                      className="w-40 h-40 rounded-lg object-contain bg-white border border-zinc-200 p-1"
                    />
                  ) : (
                    <div className="w-full max-w-[320px] h-[220px] rounded-xl bg-zinc-100 border border-zinc-200 overflow-hidden">
                      <UmbrellaPreview3D
                        modelPath={data.modelPath}
                        color={data.modelColor || "#18181b"}
                      />
                    </div>
                  )}
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 block">
                      Current File Preview
                    </span>
                    <span className="text-xs font-mono text-zinc-700 truncate block">
                      {data.modelPath}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-2">
                Stats Cards (4 Items)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(data.stats || []).map((st, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl border border-zinc-200 bg-zinc-50/50 space-y-2"
                  >
                    <input
                      type="text"
                      value={st.value}
                      onChange={(e) => updateStat(idx, "value", e.target.value)}
                      placeholder="43+"
                      className="w-full px-3 py-1.5 rounded-lg border border-zinc-200 bg-white text-sm font-bold"
                    />
                    <input
                      type="text"
                      value={st.label}
                      onChange={(e) => updateStat(idx, "label", e.target.value)}
                      placeholder="YEARS OF EXPERIENCE"
                      className="w-full px-3 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
              CTA Button Text
            </label>
            <input
              type="text"
              value={data.ctaText}
              onChange={(e) => updateField("ctaText", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50/50 text-[13px] focus:outline-none focus:ring-2 focus:ring-[#ed2690]/30 focus:border-[#ed2690]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
              CTA Link
            </label>
            <input
              type="text"
              value={data.ctaLink}
              onChange={(e) => updateField("ctaLink", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50/50 text-[13px] focus:outline-none focus:ring-2 focus:ring-[#ed2690]/30 focus:border-[#ed2690]"
            />
          </div>
        </div>

        {/* Bottom Save Changes Bar */}
        <div className="pt-4 border-t border-zinc-100 flex items-center justify-end gap-3">
          {savedMsg && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600">
              <CheckCircle2 className="w-4 h-4" />
              {savedMsg}
            </span>
          )}
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#ed2690] hover:bg-zinc-900 text-white text-xs font-bold uppercase tracking-wider shadow-md shadow-[#ed2690]/20 transition-all cursor-pointer disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            Save Changes
          </button>
        </div>
      </div>
    </DashboardShell>
  );
}
