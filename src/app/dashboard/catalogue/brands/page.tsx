"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Pencil, Trash2, X, Save } from "lucide-react";
import DashboardShell from "@/components/dashboard/DashboardShell";
import AdvancedDataTable from "@/components/dashboard/AdvancedDataTable";
import DeleteConfirmModal from "@/components/dashboard/DeleteConfirmModal";
import { useToast } from "@/components/dashboard/ToastProvider";

interface BrandRow {
  _id?: string;
  title: string;
  name?: string;
  slug: string;
  image?: string;
  logo?: string;
  imageTitle?: string;
  altText?: string;
  tagline?: string;
  shortDescription?: string;
  fullDescription?: string;
  backgroundTheme?: "dark" | "light" | "charcoal";
  displayOrder?: number;
  isActive?: boolean;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    keywords?: string[];
    canonicalUrl?: string;
    ogImage?: string;
    schema?: string;
  };
}

export default function AdminBrandsPage() {
  const router = useRouter();
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState("");
  const [homeContent, setHomeContent] = useState<Record<string, { enabled?: boolean }>>({});
  const [brands, setBrands] = useState<BrandRow[]>([]);
  const [editing, setEditing] = useState<BrandRow | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<BrandRow | null>(null);
  const [pageModalOpen, setPageModalOpen] = useState(false);
  const [pageSettings, setPageSettings] = useState<{
    heroEyebrow: string;
    heroHeading: string;
    heroDescription: string;
    comparisonHeading: string;
    faqHeading: string;
    faqs: { question: string; answer: string }[];
    seoTitle: string;
    seoDescription: string;
  } | null>(null);
  const [savingPage, setSavingPage] = useState(false);

  const openPageSettings = async () => {
    const res = await fetch("/api/brands-page", { cache: "no-store" });
    if (res.ok) {
      const json = await res.json();
      setPageSettings(json.data);
      setPageModalOpen(true);
    }
  };

  const savePageSettings = async () => {
    if (!pageSettings) return;
    setSavingPage(true);
    try {
      const res = await fetch("/api/brands-page", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pageSettings),
      });
      if (res.ok) {
        toast.success("Brands page & FAQ settings saved.");
        setPageModalOpen(false);
      } else {
        toast.error("Failed to save page settings.");
      }
    } finally {
      setSavingPage(false);
    }
  };

  const loadData = async () => {
    const res = await fetch("/api/brands", { cache: "no-store" });
    if (res.ok) {
      const json = await res.json();
      setBrands(json.data || []);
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
    if (!editing?.title) {
      toast.warning("Brand title is required.");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/brands", {
        method: isNew ? "POST" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editing),
      });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json.message || "Failed to save brand.");
        return;
      }
      toast.success("Brand saved.");
      setEditing(null);
      await loadData();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget?._id) return;
    const res = await fetch(`/api/brands?id=${encodeURIComponent(deleteTarget._id)}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Brand deleted.");
      await loadData();
    } else {
      toast.error("Failed to delete brand.");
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
        title={`Brands (${brands.length})`}
        subtitle="Manage umbrella brands, images, alt text, and SEO metadata."
        data={brands}
        exportFilename="jyoti-brands"
        searchPlaceholder="Search brand title or slug..."
        searchFilter={(r, q) =>
          [r.title, r.slug].some((v) => String(v || "").toLowerCase().includes(q))
        }
        headerActions={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openPageSettings}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-zinc-300 dark:border-zinc-700 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              Page & FAQ Settings
            </button>
            <button
              type="button"
              onClick={() => {
                setIsNew(true);
                setEditing({ title: "", slug: "", image: "", imageTitle: "", altText: "", isActive: true });
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#ed2690] hover:bg-[#d41e7f] text-white text-xs font-bold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Brand
            </button>
          </div>
        }
        columns={[
          {
            key: "title",
            header: "Brand",
            exportValue: (r) => r.title,
            render: (r) => (
              <div className="flex items-center gap-2.5">
                {r.image && (
                  <img src={r.image} alt={r.altText || r.title} className="w-8 h-8 rounded-lg object-contain border border-zinc-200 bg-white" />
                )}
                <div>
                  <div className="font-semibold text-zinc-900 dark:text-zinc-100">{r.title}</div>
                  <div className="text-[11px] font-mono text-zinc-400">{r.slug}</div>
                </div>
              </div>
            ),
          },
          {
            key: "status",
            header: "Status",
            exportValue: (r) => (r.isActive !== false ? "Active" : "Inactive"),
            render: (r) => (
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${r.isActive !== false ? "bg-emerald-50 text-emerald-700" : "bg-zinc-100 text-zinc-500"}`}>
                {r.isActive !== false ? "Active" : "Inactive"}
              </span>
            ),
          },
          {
            key: "action",
            header: "Action",
            align: "right",
            render: (r) => (
              <div className="inline-flex items-center gap-1.5">
                <button type="button" onClick={() => { setIsNew(false); setEditing(r); }} className="w-7 h-7 rounded-lg bg-pink-50 text-[#ed2690] hover:bg-[#ed2690] hover:text-white inline-flex items-center justify-center cursor-pointer">
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button type="button" onClick={() => setDeleteTarget(r)} className="w-7 h-7 rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white inline-flex items-center justify-center cursor-pointer">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ),
          },
        ]}
      />

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 backdrop-blur-sm p-4">
          <div data-lenis-prevent="true" className="w-full max-w-2xl max-h-[88vh] flex flex-col rounded-2xl bg-white text-zinc-900 border border-zinc-200 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-100 shrink-0">
              <h3 className="text-sm font-bold">{isNew ? "Create Brand" : "Edit Brand"}</h3>
              <button type="button" onClick={() => setEditing(null)} className="p-1 text-zinc-400 hover:text-zinc-700 cursor-pointer"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-5 overflow-y-auto flex-1 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Brand Title *</label>
                  <input type="text" value={editing.title || ""} onChange={(e) => setEditing({ ...editing, title: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Slug</label>
                  <input type="text" value={editing.slug || ""} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} placeholder="auto-generated" className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs font-mono" />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Brand Image</label>
                <input type="file" accept=".png,.jpg,.jpeg,.webp" onChange={(e) => { const f = e.target.files?.[0]; if (f) uploadImage(f, (url) => setEditing({ ...editing, image: url })); }} className="text-xs text-zinc-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-pink-50 file:text-[#ed2690] cursor-pointer" />
                {editing.image && <img src={editing.image} alt={editing.altText || editing.title} className="mt-2 w-24 h-24 rounded-xl border border-zinc-200 object-contain p-1" />}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Image Title</label>
                  <input type="text" value={editing.imageTitle || ""} onChange={(e) => setEditing({ ...editing, imageTitle: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Alt Text</label>
                  <input type="text" value={editing.altText || ""} onChange={(e) => setEditing({ ...editing, altText: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs" />
                </div>
              </div>
              <div className="pt-3 border-t border-zinc-100 space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#ed2690]">SEO & Meta</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Meta Title</label>
                    <input type="text" value={editing.seo?.metaTitle || ""} onChange={(e) => setEditing({ ...editing, seo: { ...(editing.seo || {}), metaTitle: e.target.value } })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Canonical URL</label>
                    <input type="text" value={editing.seo?.canonicalUrl || ""} onChange={(e) => setEditing({ ...editing, seo: { ...(editing.seo || {}), canonicalUrl: e.target.value } })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Meta Keywords (comma-separated)</label>
                  <input type="text" value={Array.isArray(editing.seo?.keywords) ? editing.seo.keywords.join(", ") : (editing.seo?.keywords || "")} onChange={(e) => setEditing({ ...editing, seo: { ...(editing.seo || {}), keywords: e.target.value.split(",").map((k: string) => k.trim()).filter(Boolean) } })} placeholder="e.g. eseries, jyoti umbrella, wholesale" className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Meta Description</label>
                  <textarea rows={2} value={editing.seo?.metaDescription || ""} onChange={(e) => setEditing({ ...editing, seo: { ...(editing.seo || {}), metaDescription: e.target.value } })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Schema Markup (JSON-LD)</label>
                  <textarea rows={3} value={editing.seo?.schema || ""} onChange={(e) => setEditing({ ...editing, seo: { ...(editing.seo || {}), schema: e.target.value } })} placeholder='{"@context":"https://schema.org","@type":"Brand","name":"..."}' className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs font-mono" />
                </div>
              </div>
              <label className="inline-flex items-center gap-1.5 text-xs cursor-pointer">
                <input type="checkbox" checked={editing.isActive !== false} onChange={(e) => setEditing({ ...editing, isActive: e.target.checked })} />
                Active
              </label>
            </div>
            <div className="px-5 py-3 bg-zinc-50/70 border-t border-zinc-100 flex justify-end gap-2 shrink-0">
              <button type="button" onClick={() => setEditing(null)} className="px-4 py-1.5 rounded-xl border border-zinc-200 text-xs font-semibold cursor-pointer">Cancel</button>
              <button type="button" disabled={saving} onClick={handleSave} className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#ed2690] text-white text-xs font-bold cursor-pointer disabled:opacity-60">
                {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />} Save
              </button>
            </div>
          </div>
        </div>
      )}

      <DeleteConfirmModal open={Boolean(deleteTarget)} title="Delete Brand" itemName={deleteTarget?.title} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </DashboardShell>
  );
}
