"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import * as LucideIcons from "lucide-react";
import { Save, Loader2, CheckCircle2, Plus, Trash2 } from "lucide-react";
import DashboardShell, { ABOUT_SECTIONS } from "@/components/dashboard/DashboardShell";

export default function DashboardAboutSectionPage() {
  const params = useParams<{ section: string }>();
  const router = useRouter();
  const sectionSlug = params?.section || "";
  const sectionMeta = ABOUT_SECTIONS.find((s) => s.slug === sectionSlug);

  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState("");
  const [homeContent, setHomeContent] = useState<Record<string, { enabled?: boolean }>>({});
  const [aboutData, setAboutData] = useState<Record<string, Record<string, unknown>> | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");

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

        const [hRes, aRes] = await Promise.all([
          fetch("/api/home-content"),
          fetch("/api/about-content", { cache: "no-store" }),
        ]);
        if (hRes.ok) setHomeContent(await hRes.json());
        if (aRes.ok) setAboutData(await aRes.json());
      } catch {
        router.replace("/login");
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [router]);

  if (loading || !aboutData) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center">
        <Loader2 className="w-7 h-7 animate-spin text-[#ed2690]" />
      </div>
    );
  }

  if (!sectionMeta || !aboutData[sectionMeta.key]) {
    return (
      <DashboardShell userEmail={userEmail} content={homeContent}>
        <div className="bg-white rounded-2xl border border-zinc-200 p-8 text-center">
          <h1 className="text-lg font-bold text-zinc-900">About section not found</h1>
        </div>
      </DashboardShell>
    );
  }

  const key = sectionMeta.key;
  const sec = aboutData[key];

  const updateField = (field: string, value: unknown) => {
    setAboutData({
      ...aboutData,
      [key]: { ...sec, [field]: value },
    });
  };

  const uploadImage = async (file: File, onSuccess: (url: string) => void) => {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    if (res.ok) {
      const r = await res.json();
      onSuccess(r.url);
    }
  };

  const renderLucidePreview = (iconName: string) => {
    const icons = LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>;
    const pascal = iconName
      .trim()
      .split(/[-_\s]+/)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join("");
    const IconComp = icons[iconName] || icons[pascal] || LucideIcons.Award;
    return <IconComp className="w-4 h-4 text-[#ed2690]" />;
  };

  const handleSave = async () => {
    setSaving(true);
    setSavedMsg("");
    try {
      const res = await fetch("/api/about-content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(aboutData),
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
    <DashboardShell userEmail={userEmail} content={homeContent}>
      <div className="mb-6">
        <h1 className="text-xl font-black text-zinc-900 tracking-tight">
          About Us — {sectionMeta.label}
        </h1>
        <p className="text-[11px] text-zinc-500 mt-0.5">
          Manage content and images for this About Us section.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-zinc-200/80 p-5 sm:p-6 shadow-xs space-y-4">
        {"badge" in sec && (
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
              Badge / Eyebrow
            </label>
            <input
              type="text"
              value={String(sec.badge || "")}
              onChange={(e) => updateField("badge", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50/50 text-[13px]"
            />
          </div>
        )}

        {"title" in sec && (
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
              Title
            </label>
            <input
              type="text"
              value={String(sec.title || "")}
              onChange={(e) => updateField("title", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50/50 text-[13px]"
            />
          </div>
        )}

        {"subtitle" in sec && (
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
              Subtitle
            </label>
            <textarea
              rows={2}
              value={String(sec.subtitle || "")}
              onChange={(e) => updateField("subtitle", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50/50 text-[13px]"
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
              className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50/50 text-[13px]"
            />
          </div>
        )}

        {!Array.isArray(sec.images) && ("backgroundImage" in sec || "image" in sec) && (() => {
          if (sectionSlug === "network") return null;
          const imgKey = "backgroundImage" in sec ? "backgroundImage" : "image";
          const imgVal = String(sec[imgKey] || "");
          return (
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                Section Image
              </label>
              <input
                type="file"
                accept=".png,.jpg,.jpeg,.webp"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) uploadImage(f, (url) => updateField(imgKey, url));
                }}
                className="text-xs text-zinc-600 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-pink-50 file:text-[#ed2690] cursor-pointer"
              />
              {imgVal && (
                <div className="mt-2 p-2 rounded-xl bg-zinc-50 border border-zinc-200 inline-block">
                  <img src={imgVal} alt="Preview" className="w-48 h-28 object-cover rounded-lg" />
                </div>
              )}
            </div>
          );
        })()}

        {Array.isArray(sec.images) && (
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                Gallery Images ({(sec.images as string[]).length})
              </label>
              <button
                type="button"
                onClick={() => updateField("images", [...(sec.images as string[]), "/banner1.png"])}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-[#ed2690] text-white text-[11px] font-bold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Image
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(sec.images as string[]).map((imgUrl, idx) => (
                <div key={idx} className="p-2.5 rounded-xl border border-zinc-200 bg-zinc-50/50 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-zinc-500">Image #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const next = [...(sec.images as string[])];
                        next.splice(idx, 1);
                        updateField("images", next);
                      }}
                      className="text-red-500 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {imgUrl && (
                    <img src={imgUrl} alt={`Overview ${idx + 1}`} className="w-full h-24 object-cover rounded-lg border border-zinc-200" />
                  )}
                  <input
                    type="file"
                    accept=".png,.jpg,.jpeg,.webp"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) {
                        uploadImage(f, (url) => {
                          const next = [...(sec.images as string[])];
                          next[idx] = url;
                          updateField("images", next);
                        });
                      }
                    }}
                    className="w-full text-[10px] text-zinc-600 file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:text-[10px] file:font-bold file:bg-pink-50 file:text-[#ed2690] cursor-pointer"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {Array.isArray(sec.bullets) && (
          <div className="space-y-2 pt-2">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                Bullet Points ({(sec.bullets as string[]).length})
              </label>
              <button
                type="button"
                onClick={() => updateField("bullets", [...(sec.bullets as string[]), "New highlight"])}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-[#ed2690] text-white text-[11px] font-bold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Bullet
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {(sec.bullets as string[]).map((b, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={b}
                    onChange={(e) => {
                      const next = [...(sec.bullets as string[])];
                      next[idx] = e.target.value;
                      updateField("bullets", next);
                    }}
                    className="flex-1 px-3 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const next = [...(sec.bullets as string[])];
                      next.splice(idx, 1);
                      updateField("bullets", next);
                    }}
                    className="w-7 h-7 rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white inline-flex items-center justify-center cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {Array.isArray(sec.stats) && (
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                Network Counter Stats ({(sec.stats as Record<string, string>[]).length})
              </label>
              <button
                type="button"
                onClick={() =>
                  updateField("stats", [
                    ...(sec.stats as Record<string, string>[]),
                    { value: "10+", label: "New Stat", description: "Description" },
                  ])
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-[#ed2690] text-white text-[11px] font-bold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Stat
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(sec.stats as Record<string, string>[]).map((st, idx) => (
                <div key={idx} className="p-3 rounded-xl border border-zinc-200 bg-zinc-50/50 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-zinc-700">#{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const next = [...(sec.stats as Record<string, string>[])];
                        next.splice(idx, 1);
                        updateField("stats", next);
                      }}
                      className="text-red-500 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={st.value || ""}
                    onChange={(e) => {
                      const next = [...(sec.stats as Record<string, string>[])];
                      next[idx] = { ...next[idx], value: e.target.value };
                      updateField("stats", next);
                    }}
                    placeholder="Value (e.g. 28+)"
                    className="w-full px-3 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs font-bold"
                  />
                  <input
                    type="text"
                    value={st.label || ""}
                    onChange={(e) => {
                      const next = [...(sec.stats as Record<string, string>[])];
                      next[idx] = { ...next[idx], label: e.target.value };
                      updateField("stats", next);
                    }}
                    placeholder="Label (e.g. States Covered)"
                    className="w-full px-3 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs"
                  />
                  <textarea
                    rows={2}
                    value={st.description || ""}
                    onChange={(e) => {
                      const next = [...(sec.stats as Record<string, string>[])];
                      next[idx] = { ...next[idx], description: e.target.value };
                      updateField("stats", next);
                    }}
                    placeholder="Sublabel / Description"
                    className="w-full px-3 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs resize-y"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {Array.isArray(sec.locations) && (
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                Depot &amp; Office Locations ({(sec.locations as Record<string, string>[]).length})
              </label>
              <button
                type="button"
                onClick={() =>
                  updateField("locations", [
                    ...(sec.locations as Record<string, string>[]),
                    { name: "New Depot", address: "Address", type: "REGIONAL DEPOT" },
                  ])
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-[#ed2690] text-white text-[11px] font-bold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Location
              </button>
            </div>
            <div className="space-y-2.5">
              {(sec.locations as Record<string, string>[]).map((loc, idx) => (
                <div key={idx} className="p-3 rounded-xl border border-zinc-200 bg-zinc-50/50 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-zinc-700">#{idx + 1} — {loc.name}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const next = [...(sec.locations as Record<string, string>[])];
                        next.splice(idx, 1);
                        updateField("locations", next);
                      }}
                      className="text-red-500 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={loc.name || ""}
                      onChange={(e) => {
                        const next = [...(sec.locations as Record<string, string>[])];
                        next[idx] = { ...next[idx], name: e.target.value };
                        updateField("locations", next);
                      }}
                      placeholder="Office / Depot Name"
                      className="px-3 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs font-semibold"
                    />
                    <input
                      type="text"
                      value={loc.type || ""}
                      onChange={(e) => {
                        const next = [...(sec.locations as Record<string, string>[])];
                        next[idx] = { ...next[idx], type: e.target.value };
                        updateField("locations", next);
                      }}
                      placeholder="Type (e.g. COMMERCIAL OFFICE)"
                      className="px-3 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs"
                    />
                  </div>
                  <input
                    type="text"
                    value={loc.address || ""}
                    onChange={(e) => {
                      const next = [...(sec.locations as Record<string, string>[])];
                      next[idx] = { ...next[idx], address: e.target.value };
                      updateField("locations", next);
                    }}
                    placeholder="Full Address"
                    className="w-full px-3 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs"
                  />
                </div>
              ))}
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
                onClick={() => {
                  const next = [
                    ...(sec.items as Record<string, string>[]),
                    key === "counter"
                      ? { value: "10+", label: "New Stat", iconName: "Award" }
                      : { year: "2026", title: "Milestone", description: "", image: "/banner1.png" },
                  ];
                  updateField("items", next);
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-[#ed2690] text-white text-[11px] font-bold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Item
              </button>
            </div>
            {(sec.items as Record<string, string>[]).map((item, idx) => (
              <div key={idx} className="p-3 rounded-xl border border-zinc-200 bg-zinc-50/50 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-zinc-700">#{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() => {
                      const next = [...(sec.items as Record<string, string>[])];
                      next.splice(idx, 1);
                      updateField("items", next);
                    }}
                    className="text-red-500 hover:text-red-700 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {Object.keys(item).map((k) =>
                    k === "iconName" ? (
                      <div key={k} className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg bg-pink-50 border border-pink-200 flex items-center justify-center shrink-0">
                          {renderLucidePreview(item[k] || "")}
                        </span>
                        <input
                          type="text"
                          value={item[k] || ""}
                          onChange={(e) => {
                            const next = [...(sec.items as Record<string, string>[])];
                            next[idx] = { ...next[idx], [k]: e.target.value };
                            updateField("items", next);
                          }}
                          placeholder="Lucide Icon (Award, Umbrella...)"
                          className="flex-1 px-3 py-1.5 rounded-lg border border-zinc-200 bg-white font-mono text-xs"
                        />
                      </div>
                    ) : (
                      <input
                        key={k}
                        type="text"
                        value={item[k] || ""}
                        onChange={(e) => {
                          const next = [...(sec.items as Record<string, string>[])];
                          next[idx] = { ...next[idx], [k]: e.target.value };
                          updateField("items", next);
                        }}
                        placeholder={k}
                        className="px-3 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs"
                      />
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {Array.isArray(sec.pillars) && (
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                Pillars ({(sec.pillars as Record<string, string>[]).length})
              </label>
              <button
                type="button"
                onClick={() =>
                  updateField("pillars", [
                    ...(sec.pillars as { title: string; description: string; points?: string[] }[]),
                    { title: "NEW PILLAR", description: "", points: ["Point 1"] },
                  ])
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-[#ed2690] text-white text-[11px] font-bold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Pillar
              </button>
            </div>
            {(sec.pillars as { title: string; description: string; points?: string[] }[]).map((p, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-zinc-200 bg-zinc-50/50 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-zinc-700">#{idx + 1} — {p.title}</span>
                  <button
                    type="button"
                    onClick={() => {
                      const next = [...(sec.pillars as { title: string; description: string; points?: string[] }[])];
                      next.splice(idx, 1);
                      updateField("pillars", next);
                    }}
                    className="text-red-500 hover:text-red-700 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="space-y-2">
                  <input
                    type="text"
                    value={p.title || ""}
                    onChange={(e) => {
                      const next = [...(sec.pillars as { title: string; description: string; points?: string[] }[])];
                      next[idx] = { ...next[idx], title: e.target.value };
                      updateField("pillars", next);
                    }}
                    placeholder="Title (e.g. OUR MISSION)"
                    className="w-full px-3 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs font-semibold"
                  />
                  <textarea
                    rows={2}
                    value={p.description || ""}
                    onChange={(e) => {
                      const next = [...(sec.pillars as { title: string; description: string; points?: string[] }[])];
                      next[idx] = { ...next[idx], description: e.target.value };
                      updateField("pillars", next);
                    }}
                    placeholder="Description"
                    className="w-full px-3 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs"
                  />
                  <div className="space-y-1.5 pt-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase text-zinc-500">Checklist Points</span>
                      <button
                        type="button"
                        onClick={() => {
                          const next = [...(sec.pillars as { title: string; description: string; points?: string[] }[])];
                          next[idx] = { ...next[idx], points: [...(next[idx].points || []), "New point"] };
                          updateField("pillars", next);
                        }}
                        className="text-[10px] font-bold text-[#ed2690] hover:underline cursor-pointer"
                      >
                        + Add Point
                      </button>
                    </div>
                    {(p.points || []).map((pt, pIdx) => (
                      <div key={pIdx} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={pt}
                          onChange={(e) => {
                            const next = [...(sec.pillars as { title: string; description: string; points?: string[] }[])];
                            const pts = [...(next[idx].points || [])];
                            pts[pIdx] = e.target.value;
                            next[idx] = { ...next[idx], points: pts };
                            updateField("pillars", next);
                          }}
                          className="flex-1 px-2.5 py-1 rounded-lg border border-zinc-200 bg-white text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const next = [...(sec.pillars as { title: string; description: string; points?: string[] }[])];
                            const pts = [...(next[idx].points || [])];
                            pts.splice(pIdx, 1);
                            next[idx] = { ...next[idx], points: pts };
                            updateField("pillars", next);
                          }}
                          className="text-red-500 hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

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
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#ed2690] to-[#d41c7d] hover:from-zinc-900 hover:to-zinc-800 text-white text-xs font-semibold tracking-wide shadow-lg shadow-[#ed2690]/25 cursor-pointer disabled:opacity-60"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Changes
          </button>
        </div>
      </div>
    </DashboardShell>
  );
}
