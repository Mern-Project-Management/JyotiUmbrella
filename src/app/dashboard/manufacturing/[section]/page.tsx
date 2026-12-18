"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Save, Loader2, CheckCircle2, Plus, Trash2 } from "lucide-react";
import DashboardShell, { MANUFACTURING_SECTIONS } from "@/components/dashboard/DashboardShell";
import DeleteConfirmModal from "@/components/dashboard/DeleteConfirmModal";

export default function DashboardManufacturingSectionPage() {
  const params = useParams();
  const router = useRouter();
  const sectionSlug = String(params?.section || "banner");

  const sectionMeta =
    MANUFACTURING_SECTIONS.find((s) => s.slug === sectionSlug) ||
    MANUFACTURING_SECTIONS[0];
  const sectionKey = sectionMeta.key;

  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState("");
  const [homeContent, setHomeContent] = useState<Record<string, { enabled?: boolean }>>({});
  const [mfgContent, setMfgContent] = useState<Record<string, Record<string, unknown>>>({});
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");
  const [deleteIdx, setDeleteIdx] = useState<number | null>(null);

  useEffect(() => {
    async function init() {
      try {
        const authRes = await fetch("/api/auth/me");
        if (!authRes.ok) {
          router.replace("/dashboard/login");
          return;
        }
        const authData = await authRes.json();
        setUserEmail(authData.user?.email || "admin@jyotiumbrella.com");

        const [hRes, mRes] = await Promise.all([
          fetch("/api/home-content"),
          fetch("/api/manufacturing-content", { cache: "no-store" }),
        ]);
        if (hRes.ok) setHomeContent(await hRes.json());
        if (mRes.ok) setMfgContent(await mRes.json());
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [router]);

  const sec = mfgContent[sectionKey] || {};

  const updateField = (field: string, value: unknown) => {
    setMfgContent((prev) => ({
      ...prev,
      [sectionKey]: {
        ...(prev[sectionKey] || {}),
        [field]: value,
      },
    }));
  };

  const uploadImage = async (file: File, onDone: (url: string) => void) => {
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: formData });
    if (res.ok) {
      const data = await res.json();
      if (data.url) onDone(data.url);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setSavedMsg("");
    try {
      const res = await fetch("/api/manufacturing-content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(mfgContent),
      });
      if (res.ok) {
        setSavedMsg("Saved successfully!");
        setTimeout(() => setSavedMsg(""), 3000);
      }
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f5f2f8] flex items-center justify-center">
        <Loader2 className="w-7 h-7 animate-spin text-[#ed2690]" />
      </div>
    );
  }

  return (
    <DashboardShell
      userEmail={userEmail}
      content={homeContent}
    >
      <div className="bg-white rounded-2xl border border-zinc-200/80 shadow-sm p-6 space-y-5 max-w-4xl">
        <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
          <div>
            <h2 className="text-base font-bold text-zinc-900">{sectionMeta.label}</h2>
            <p className="text-xs text-zinc-500">
              Manage the {sectionMeta.label.toLowerCase()} content for the Manufacturing page.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-700 cursor-pointer">
            <input
              type="checkbox"
              checked={sec.enabled !== false}
              onChange={(e) => updateField("enabled", e.target.checked)}
              className="rounded border-zinc-300 text-[#ed2690] focus:ring-[#ed2690]"
            />
            Visible on Website
          </label>
        </div>

        {sectionKey !== "banner" && sectionKey !== "manufacturingTimeline" && "badge" in sec && (
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
              Badge / Eyebrow
            </label>
            <input
              type="text"
              value={String(sec.badge || "")}
              onChange={(e) => updateField("badge", e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 text-sm"
            />
          </div>
        )}

        {sectionKey !== "manufacturingTimeline" && (
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
              Title
            </label>
            <input
              type="text"
              value={String(sec.title || "")}
              onChange={(e) => updateField("title", e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 text-sm font-semibold"
            />
          </div>
        )}

        {sectionKey !== "manufacturingTimeline" && "subtitle" in sec && (
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
              Subtitle
            </label>
            <textarea
              rows={2}
              value={String(sec.subtitle || "")}
              onChange={(e) => updateField("subtitle", e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 text-sm resize-y"
            />
          </div>
        )}

        {"description" in sec && (
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
              Description
            </label>
            <textarea
              rows={3}
              value={String(sec.description || "")}
              onChange={(e) => updateField("description", e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 text-sm resize-y"
            />
          </div>
        )}

        {sectionKey === "manufacturingTimeline" && (
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
              Timeline Video (MP4)
            </label>
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
              <input
                type="file"
                accept=".mp4,.webm"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) uploadImage(f, (url) => updateField("videoUrl", url));
                }}
                className="text-xs text-zinc-600 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-pink-50 file:text-[#ed2690] cursor-pointer"
              />
              <input
                type="text"
                value={String(sec.videoUrl || "")}
                onChange={(e) => updateField("videoUrl", e.target.value)}
                placeholder="/new_manufacturing.mp4"
                className="flex-1 w-full px-3.5 py-2 rounded-xl border border-zinc-200 text-xs font-mono"
              />
            </div>
            {Boolean(sec.videoUrl) && (
              <div className="mt-3 w-64 rounded-xl overflow-hidden border border-zinc-200 bg-zinc-950">
                <video
                  src={String(sec.videoUrl)}
                  muted
                  playsInline
                  controls
                  className="w-full h-auto"
                />
              </div>
            )}
          </div>
        )}

        {sectionKey === "banner" && (
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
              Banner Background Image
            </label>
            <input
              type="file"
              accept=".png,.jpg,.jpeg,.webp"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) uploadImage(f, (url) => updateField("backgroundImage", url));
              }}
              className="text-xs text-zinc-600 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-pink-50 file:text-[#ed2690] cursor-pointer"
            />
            {Boolean(sec.backgroundImage) && (
              <div className="mt-3 w-48 h-28 rounded-xl overflow-hidden border border-zinc-200 bg-zinc-100">
                <img
                  src={String(sec.backgroundImage)}
                  alt="Banner preview"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                  Image Title
                </label>
                <input
                  type="text"
                  value={String(sec.imageTitle || "")}
                  onChange={(e) => updateField("imageTitle", e.target.value)}
                  className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                  Image Alt Text
                </label>
                <input
                  type="text"
                  value={String(sec.imageAlt || "")}
                  onChange={(e) => updateField("imageAlt", e.target.value)}
                  className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs"
                />
              </div>
            </div>
          </div>
        )}

        {Array.isArray(sec.items) && (
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                Items ({(sec.items as Record<string, string>[]).length})
              </label>
              <button
                type="button"
                onClick={() =>
                  updateField("items", [
                    ...(sec.items as Record<string, string>[]),
                    sectionKey === "productionCapacity"
                      ? { value: "100+", label: "New Metric", description: "Description" }
                      : { title: "New Item", subtitle: "Subtitle", description: "Description", metric: "Metric" },
                  ])
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-[#ed2690] text-white text-[11px] font-bold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Item
              </button>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {(sec.items as Record<string, string>[]).map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-xl border border-zinc-200 bg-zinc-50/50 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-zinc-700">#{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => setDeleteIdx(idx)}
                      className="text-red-500 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {Object.keys(item).map((k) => (
                    <div key={k} className={k === "description" || k === "imageSrc" || k === "image" ? "sm:col-span-2" : ""}>
                      <label className="block text-[10px] font-bold uppercase text-zinc-400 mb-0.5">
                        {k}
                      </label>
                      {k === "imageSrc" || k === "image" ? (
                        <div className="space-y-2">
                          <input
                            type="file"
                            accept=".png,.jpg,.jpeg,.webp"
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              if (f) {
                                uploadImage(f, (url) => {
                                  const next = [...(sec.items as Record<string, string>[])];
                                  next[idx] = { ...next[idx], [k]: url };
                                  updateField("items", next);
                                });
                              }
                            }}
                            className="text-[11px] text-zinc-600 file:mr-2 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-[11px] file:font-bold file:bg-pink-50 file:text-[#ed2690] cursor-pointer"
                          />
                          {Boolean(item[k]) && (
                            <div className="w-32 h-20 rounded-lg overflow-hidden border border-zinc-200 bg-zinc-100">
                              <img
                                src={item[k]}
                                alt={item.name || item.title || "Preview"}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          )}
                        </div>
                      ) : k === "description" ? (
                        <textarea
                          rows={2}
                          value={item[k] || ""}
                          onChange={(e) => {
                            const next = [...(sec.items as Record<string, string>[])];
                            next[idx] = { ...next[idx], [k]: e.target.value };
                            updateField("items", next);
                          }}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs resize-y"
                        />
                      ) : (
                        <input
                          type="text"
                          value={item[k] || ""}
                          onChange={(e) => {
                            const next = [...(sec.items as Record<string, string>[])];
                            next[idx] = { ...next[idx], [k]: e.target.value };
                            updateField("items", next);
                          }}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs"
                        />
                      )}
                    </div>
                  ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-zinc-100 flex items-center justify-end gap-3">
          {savedMsg && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
              <CheckCircle2 className="w-4 h-4" />
              {savedMsg}
            </span>
          )}
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#ed2690] hover:bg-[#d41e7f] text-white text-xs font-bold shadow-sm cursor-pointer disabled:opacity-60"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Changes
          </button>
        </div>
      </div>

      <DeleteConfirmModal
        open={deleteIdx !== null}
        title="Delete Item"
        itemName={deleteIdx !== null ? `Item #${deleteIdx + 1}` : undefined}
        description="Are you sure you want to delete this item? This action cannot be undone."
        onConfirm={() => {
          if (deleteIdx !== null && Array.isArray(sec.items)) {
            const next = [...(sec.items as Record<string, string>[])];
            next.splice(deleteIdx, 1);
            updateField("items", next);
            setDeleteIdx(null);
          }
        }}
        onCancel={() => setDeleteIdx(null)}
      />
    </DashboardShell>
  );
}
