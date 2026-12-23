"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";

const JoditEditor = dynamic(() => import("jodit-react"), { ssr: false });
import { Loader2, Plus, Pencil, Trash2, X, Save } from "lucide-react";
import DashboardShell from "@/components/dashboard/DashboardShell";
import AdvancedDataTable from "@/components/dashboard/AdvancedDataTable";
import DeleteConfirmModal from "@/components/dashboard/DeleteConfirmModal";
import { useToast } from "@/components/dashboard/ToastProvider";
import GlbUmbrellaViewer from "@/components/canvas/GlbUmbrellaViewer";

interface CategoryRow {
  _id: string;
  name: string;
  slug: string;
  type: string;
  sortOrder: number;
  isActive: boolean;
  showInNavbar: boolean;
  productCount?: number;
  shortDescription?: string;
  imageTitle?: string;
  imageAlt?: string;
  glbUrl?: string;
  technicalOverview?: string;
  technicalDescription?: string;
  technicalHighlights?: string[];
  faqTagline?: string;
  faqTitle?: string;
  faqs?: { question: string; answer: string }[];
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    keywords?: string[];
    canonicalUrl?: string;
    ogImage?: string;
    schema?: string;
  };
}

export default function AdminCategoriesPage() {
  const router = useRouter();
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState("");
  const [homeContent, setHomeContent] = useState<Record<string, { enabled?: boolean }>>({});
  const [categories, setCategories] = useState<CategoryRow[]>([]);
  const [editing, setEditing] = useState<Partial<CategoryRow> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<CategoryRow | null>(null);

  const loadData = async () => {
    const res = await fetch("/api/categories?all=true&limit=100", { cache: "no-store" });
    if (res.ok) {
      const json = await res.json();
      setCategories(json.data || []);
    }
  };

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
        const [hRes] = await Promise.all([fetch("/api/home-content"), loadData()]);
        if (hRes.ok) setHomeContent(await hRes.json());
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [router]);

  const handleSave = async () => {
    if (!editing?.name) {
      toast.warning("Category name is required.");
      return;
    }
    setSaving(true);
    try {
      const url = isNew ? "/api/categories" : `/api/categories/${editing.slug}`;
      const method = isNew ? "POST" : "PATCH";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editing),
      });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json.message || "Failed to save category.");
        return;
      }
      toast.success(json.message || "Category saved.");
      setEditing(null);
      await loadData();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const res = await fetch(`/api/categories/${deleteTarget.slug}`, { method: "DELETE" });
    const json = await res.json();
    if (!res.ok) {
      toast.error(json.message || "Cannot delete category.");
    } else {
      toast.success("Category deleted.");
      await loadData();
    }
    setDeleteTarget(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8fafc] dark:bg-zinc-950 flex items-center justify-center">
        <Loader2 className="w-7 h-7 animate-spin text-[#ed2690]" />
      </div>
    );
  }

  return (
    <DashboardShell userEmail={userEmail} content={homeContent}>
      <AdvancedDataTable
        title={`Categories (${categories.length})`}
        subtitle="Manage umbrella categories, slugs, types, and navbar visibility."
        data={categories}
        exportFilename="jyoti-categories"
        searchPlaceholder="Search category name, slug, type..."
        searchFilter={(r, q) =>
          [r.name, r.slug, r.type].some((v) => String(v || "").toLowerCase().includes(q))
        }
        headerActions={
          <button
            type="button"
            onClick={() => {
              setIsNew(true);
              setEditing({
                name: "",
                slug: "",
                type: "Performance",
                sortOrder: categories.length + 1,
                isActive: true,
                showInNavbar: true,
                shortDescription: "",
              });
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#ed2690] hover:bg-[#d41e7f] text-white text-xs font-bold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Category
          </button>
        }
        columns={[
          {
            key: "name",
            header: "Category",
            exportValue: (r) => `${r.name} (${r.slug})`,
            render: (r) => (
              <div>
                <div className="font-semibold text-zinc-900 dark:text-zinc-100">{r.name}</div>
                <div className="text-[11px] font-mono text-zinc-400">/{r.slug}</div>
              </div>
            ),
          },
          {
            key: "type",
            header: "Type",
            exportValue: (r) => r.type,
            render: (r) => (
              <span className="px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-[10px] font-semibold">
                {r.type}
              </span>
            ),
          },
          {
            key: "count",
            header: "Products",
            exportValue: (r) => String(r.productCount ?? 0),
            render: (r) => <span className="font-bold">{r.productCount ?? 0}</span>,
          },
          {
            key: "status",
            header: "Status",
            exportValue: (r) => (r.isActive ? "Active" : "Inactive"),
            render: (r) => (
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                  r.isActive
                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                    : "bg-zinc-100 text-zinc-500"
                }`}
              >
                {r.isActive ? "Active" : "Inactive"}
              </span>
            ),
          },
          {
            key: "action",
            header: "Action",
            align: "right",
            render: (r) => (
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setIsNew(false);
                    setEditing(r);
                  }}
                  className="w-7 h-7 rounded-lg bg-pink-50 text-[#ed2690] hover:bg-[#ed2690] hover:text-white inline-flex items-center justify-center cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(r)}
                  className="w-7 h-7 rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white inline-flex items-center justify-center cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ),
          },
        ]}
      />

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 backdrop-blur-sm p-4">
          <div
            data-lenis-prevent="true"
            className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-2xl bg-white text-zinc-900 border border-zinc-200 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-100 shrink-0">
              <h3 className="text-sm font-bold">{isNew ? "Create Category" : "Edit Category"}</h3>
              <button type="button" onClick={() => setEditing(null)} className="p-1 text-zinc-400 hover:text-zinc-700 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto flex-1 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Name *</label>
                  <input type="text" value={editing.name || ""} onChange={(e) => setEditing({ ...editing, name: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Slug</label>
                  <input type="text" value={editing.slug || ""} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} placeholder="auto-generated if empty" className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs font-mono" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Type</label>
                  <input type="text" value={editing.type || ""} onChange={(e) => setEditing({ ...editing, type: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Sort Order</label>
                  <input type="number" value={editing.sortOrder ?? 0} onChange={(e) => setEditing({ ...editing, sortOrder: Number(e.target.value) })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Short Description</label>
                <textarea rows={2} value={editing.shortDescription || ""} onChange={(e) => setEditing({ ...editing, shortDescription: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs" />
              </div>

              <div className="pt-3 border-t border-zinc-100 space-y-3">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#ed2690]">Technical Overview & Highlights</div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Technical Overview Title</label>
                  <input type="text" value={editing.technicalOverview || ""} onChange={(e) => setEditing({ ...editing, technicalOverview: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Technical Description</label>
                  <JoditEditor
                    value={editing.technicalDescription || ""}
                    config={{
                      height: 220,
                      style: {
                        fontFamily: '"WF Visual Sans", sans-serif',
                        fontSize: "13px",
                        lineHeight: "1.65",
                        color: "#18181b",
                      },
                    }}
                    onBlur={(newContent) => setEditing({ ...editing, technicalDescription: newContent })}
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[10px] font-bold uppercase text-zinc-500">Key Highlights</label>
                    <button
                      type="button"
                      onClick={() => setEditing({ ...editing, technicalHighlights: [...(editing.technicalHighlights || []), ""] })}
                      className="text-[11px] font-bold text-[#ed2690] cursor-pointer"
                    >
                      + Add Highlight
                    </button>
                  </div>
                  <div className="space-y-1.5">
                    {(editing.technicalHighlights || []).map((hl, idx) => (
                      <div key={idx} className="flex gap-2">
                        <input
                          type="text"
                          value={hl}
                          onChange={(e) => {
                            const next = [...(editing.technicalHighlights || [])];
                            next[idx] = e.target.value;
                            setEditing({ ...editing, technicalHighlights: next });
                          }}
                          className="flex-1 px-3 py-1.5 rounded-lg border border-zinc-200 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const next = [...(editing.technicalHighlights || [])];
                            next.splice(idx, 1);
                            setEditing({ ...editing, technicalHighlights: next });
                          }}
                          className="px-2 text-red-500 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-zinc-100 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#ed2690]">Category FAQs</span>
                  <button
                    type="button"
                    onClick={() => setEditing({ ...editing, faqs: [...(editing.faqs || []), { question: "", answer: "" }] })}
                    className="text-[11px] font-bold text-[#ed2690] cursor-pointer"
                  >
                    + Add FAQ
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-1">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">FAQ Tagline</label>
                    <input
                      type="text"
                      value={editing.faqTagline || ""}
                      placeholder={`${editing.name || "Category"} FAQs`}
                      onChange={(e) => setEditing({ ...editing, faqTagline: e.target.value })}
                      className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">FAQ Title</label>
                    <input
                      type="text"
                      value={editing.faqTitle || ""}
                      placeholder="Frequently Asked Questions"
                      onChange={(e) => setEditing({ ...editing, faqTitle: e.target.value })}
                      className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs"
                    />
                  </div>
                </div>
                {(editing.faqs || []).map((faq, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-zinc-50 border border-zinc-200/80 space-y-1.5">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={faq.question}
                        placeholder="Question"
                        onChange={(e) => {
                          const next = [...(editing.faqs || [])];
                          next[idx] = { ...next[idx], question: e.target.value };
                          setEditing({ ...editing, faqs: next });
                        }}
                        className="flex-1 px-2.5 py-1 rounded-lg border border-zinc-200 bg-white text-xs font-semibold"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = [...(editing.faqs || [])];
                          next.splice(idx, 1);
                          setEditing({ ...editing, faqs: next });
                        }}
                        className="px-2 text-red-500 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={faq.answer}
                      placeholder="Answer"
                      onChange={(e) => {
                        const next = [...(editing.faqs || [])];
                        next[idx] = { ...next[idx], answer: e.target.value };
                        setEditing({ ...editing, faqs: next });
                      }}
                      className="w-full px-2.5 py-1 rounded-lg border border-zinc-200 bg-white text-xs"
                    />
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-zinc-100 space-y-3">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#ed2690]">Media &amp; 3D Model (.glb)</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Image Title</label>
                    <input
                      type="text"
                      value={editing.imageTitle || ""}
                      onChange={(e) => setEditing({ ...editing, imageTitle: e.target.value })}
                      placeholder="e.g. Gents Umbrella Collection"
                      className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Image Alt Text</label>
                    <input
                      type="text"
                      value={editing.imageAlt || ""}
                      onChange={(e) => setEditing({ ...editing, imageAlt: e.target.value })}
                      placeholder="e.g. Gents automatic and folding umbrellas"
                      className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs"
                    />
                  </div>
                  <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                    <div className="h-80 w-full rounded-xl border border-zinc-200 bg-zinc-50 overflow-hidden">
                      <GlbUmbrellaViewer
                        key={editing.glbUrl || "default"}
                        modelUrl={editing.glbUrl || "/models/aether-umbrella.glb"}
                        hideControls
                        className="w-full h-full"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">3D Model (.glb / .gltf)</label>
                      <div className="space-y-2">
                        <input
                          type="file"
                          accept=".glb,.gltf"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const fd = new FormData();
                            fd.append("file", file);
                            const res = await fetch("/api/upload", { method: "POST", body: fd });
                            const json = await res.json();
                            if (json?.url) setEditing({ ...editing, glbUrl: json.url });
                          }}
                          className="w-full text-xs file:mr-3 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-[#ed2690]/10 file:text-[#ed2690] hover:file:bg-[#ed2690]/20 cursor-pointer"
                        />
                        <input
                          type="text"
                          value={editing.glbUrl || ""}
                          onChange={(e) => setEditing({ ...editing, glbUrl: e.target.value })}
                          placeholder="/models/umbrella.glb"
                          className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs font-mono"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-zinc-100 space-y-3">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#ed2690]">SEO & Meta Information</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Meta Title</label>
                    <input
                      type="text"
                      value={editing.seo?.metaTitle || ""}
                      onChange={(e) => setEditing({ ...editing, seo: { ...(editing.seo || {}), metaTitle: e.target.value } })}
                      className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Canonical URL</label>
                    <input
                      type="text"
                      value={editing.seo?.canonicalUrl || ""}
                      onChange={(e) => setEditing({ ...editing, seo: { ...(editing.seo || {}), canonicalUrl: e.target.value } })}
                      className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Keywords (comma-separated)</label>
                    <input
                      type="text"
                      value={(editing.seo?.keywords || []).join(", ")}
                      onChange={(e) =>
                        setEditing({
                          ...editing,
                          seo: {
                            ...(editing.seo || {}),
                            keywords: e.target.value.split(",").map((k) => k.trim()).filter(Boolean),
                          },
                        })
                      }
                      className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">OG Image URL</label>
                    <input
                      type="text"
                      value={editing.seo?.ogImage || ""}
                      onChange={(e) => setEditing({ ...editing, seo: { ...(editing.seo || {}), ogImage: e.target.value } })}
                      className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Meta Description</label>
                  <textarea
                    rows={2}
                    value={editing.seo?.metaDescription || ""}
                    onChange={(e) => setEditing({ ...editing, seo: { ...(editing.seo || {}), metaDescription: e.target.value } })}
                    className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Schema Markup (JSON-LD)</label>
                  <textarea
                    rows={3}
                    value={editing.seo?.schema || ""}
                    onChange={(e) => setEditing({ ...editing, seo: { ...(editing.seo || {}), schema: e.target.value } })}
                    placeholder='{"@context":"https://schema.org","@type":"CollectionPage","name":"..."}'
                    className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs font-mono"
                  />
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs pt-2">
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={editing.isActive !== false} onChange={(e) => setEditing({ ...editing, isActive: e.target.checked })} />
                  Active
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={editing.showInNavbar !== false} onChange={(e) => setEditing({ ...editing, showInNavbar: e.target.checked })} />
                  Show in Navbar
                </label>
              </div>
            </div>
            <div className="px-5 py-3 bg-zinc-50/70 border-t border-zinc-100 flex justify-end gap-2 shrink-0">
              <button type="button" onClick={() => setEditing(null)} className="px-4 py-1.5 rounded-xl border border-zinc-200 text-xs font-semibold cursor-pointer">
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={handleSave}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#ed2690] text-white text-xs font-bold cursor-pointer disabled:opacity-60"
              >
                {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      <DeleteConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Category"
        itemName={deleteTarget?.name}
        description="Categories with assigned products cannot be deleted. Reassign or deactivate instead."
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </DashboardShell>
  );
}
