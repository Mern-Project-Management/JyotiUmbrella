"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { Loader2, Pencil, Trash2, X, Save } from "lucide-react";
import DashboardShell from "@/components/dashboard/DashboardShell";
import AdvancedDataTable from "@/components/dashboard/AdvancedDataTable";
import DeleteConfirmModal from "@/components/dashboard/DeleteConfirmModal";
import { useToast } from "@/components/dashboard/ToastProvider";

const JoditEditor = dynamic(() => import("jodit-react"), { ssr: false });

interface ProductRow {
  _id: string;
  name: string;
  slug: string;
  modelCode?: string;
  srNo?: string;
  brand?: string;
  categorySlug?: string;
  shortDescription?: string;
  tagline?: string;
  description?: string;
  primaryImage?: string;
  bannerImage?: string;
  bannerTitle?: string;
  bannerDescription?: string;
  bannerImageTitle?: string;
  bannerImageAlt?: string;
  gallery?: { url: string; alt?: string; label?: string }[];
  isActive?: boolean;
  isFeatured?: boolean;
  isBestseller?: boolean;
  specifications?: {
    foldedLength?: string;
    weight?: string;
    arcSpan?: string;
    mechanism?: string;
    ribCount?: string;
    ribMaterial?: string;
    shaftMaterial?: string;
    canopyMaterial?: string;
    coating?: string;
    windResistance?: string;
    uvProtection?: string;
  };
  features?: string[];
  colors?: { name: string; hex?: string }[];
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

export default function AdminProductsPage() {
  const router = useRouter();
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState("");
  const [homeContent, setHomeContent] = useState<Record<string, { enabled?: boolean }>>({});
  const [products, setProducts] = useState<ProductRow[]>([]);
  const [categories, setCategories] = useState<{ slug: string; name: string }[]>([]);
  const [brands, setBrands] = useState<{ title: string; slug: string }[]>([]);
  const [editing, setEditing] = useState<ProductRow | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ProductRow | null>(null);

  const loadData = async () => {
    const res = await fetch("/api/products", { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : data.data || []);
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
        const [hRes, cRes] = await Promise.all([
          fetch("/api/home-content", { cache: "no-store" }),
          fetch("/api/categories?all=true&limit=100", { cache: "no-store" }),
          loadData(),
        ]);
        if (hRes.ok) {
          const hJson = await hRes.json();
          setHomeContent(hJson);
          const hcBrands = hJson?.ourBrands?.brands || [];
          setBrands(
            hcBrands
              .map((b: { name?: string; title?: string; slug?: string }) => ({
                title: b.name || b.title || "",
                slug: b.slug || (b.name || b.title || "").toLowerCase().replace(/\s+/g, "-"),
              }))
              .filter((b: { title: string }) => Boolean(b.title))
          );
        }
        if (cRes.ok) {
          const cJson = await cRes.json();
          setCategories(cJson.data || []);
        }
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
    if (!editing?.slug) return;
    setSaving(true);
    try {
      const { _id, ...payload } = editing;
      void _id;
      const res = await fetch(`/api/products/${editing.slug}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json.message || "Failed to update product.");
        return;
      }
      toast.success("Product updated.");
      setEditing(null);
      await loadData();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget?.slug) return;
    const res = await fetch(`/api/products/${deleteTarget.slug}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Product deleted.");
      await loadData();
    } else {
      toast.error("Failed to delete product.");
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

  const updateSpec = (field: string, val: string) => {
    if (!editing) return;
    setEditing({
      ...editing,
      specifications: { ...(editing.specifications || {}), [field]: val },
    });
  };

  return (
    <DashboardShell userEmail={userEmail} content={homeContent}>
      <AdvancedDataTable
        title={`Products (${products.length})`}
        subtitle="Manage umbrella catalogue products, specifications, FAQs, and SEO."
        data={products}
        exportFilename="jyoti-products"
        searchPlaceholder="Search name, model code, brand..."
        searchFilter={(r, q) =>
          [r.name, r.modelCode, r.srNo, r.brand, r.slug]
            .filter(Boolean)
            .some((v) => String(v).toLowerCase().includes(q))
        }
        columns={[
          {
            key: "name",
            header: "Product",
            exportValue: (r) => r.name,
            render: (r) => (
              <div>
                <div className="font-semibold text-zinc-900 dark:text-zinc-100">{r.name}</div>
                <div className="text-[11px] font-mono text-zinc-400">
                  {r.modelCode || r.srNo || "—"} • /{r.categorySlug || "gents"}/{r.slug}
                </div>
              </div>
            ),
          },
          {
            key: "brand",
            header: "Brand",
            exportValue: (r) => r.brand || "",
            render: (r) => (
              <span className="px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-[10px] font-semibold">
                {r.brand || "ESERIES"}
              </span>
            ),
          },
          {
            key: "status",
            header: "Status",
            exportValue: (r) => (r.isActive !== false ? "Active" : "Inactive"),
            render: (r) => (
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                  r.isActive !== false
                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                    : "bg-zinc-100 text-zinc-500"
                }`}
              >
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
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      const res = await fetch(`/api/products/${r.slug}`);
                      const json = await res.json();
                      setEditing(json.success ? json.data : r);
                    } catch {
                      setEditing(r);
                    }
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
              <h3 className="text-sm font-bold">Edit Product — {editing.name}</h3>
              <button type="button" onClick={() => setEditing(null)} className="p-1 text-zinc-400 hover:text-zinc-700 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto flex-1 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Name</label>
                  <input type="text" value={editing.name || ""} onChange={(e) => setEditing({ ...editing, name: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Slug</label>
                  <input type="text" value={editing.slug || ""} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs font-mono" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Brand</label>
                  <select
                    value={editing.brand || ""}
                    onChange={(e) => setEditing({ ...editing, brand: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs bg-white"
                  >
                    <option value="">Select Brand</option>
                    {brands.map((b) => (
                      <option key={b.slug} value={b.title}>
                        {b.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Category</label>
                  <select
                    value={editing.categorySlug || ""}
                    onChange={(e) => setEditing({ ...editing, categorySlug: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs bg-white"
                  >
                    <option value="">Select Category</option>
                    {categories.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name} ({c.slug})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Model Code</label>
                  <input type="text" value={editing.modelCode || ""} onChange={(e) => setEditing({ ...editing, modelCode: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs font-mono" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Tagline</label>
                  <input type="text" value={editing.tagline || ""} onChange={(e) => setEditing({ ...editing, tagline: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Short Description</label>
                <textarea rows={2} value={editing.shortDescription || ""} onChange={(e) => setEditing({ ...editing, shortDescription: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs" />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Detailed Description</label>
                <JoditEditor
                  value={editing.description || ""}
                  config={{
                    height: 180,
                    style: { fontFamily: '"WF Visual Sans", sans-serif', fontSize: "13px", lineHeight: "1.65", color: "#18181b" },
                  }}
                  onBlur={(val) => setEditing({ ...editing, description: val })}
                />
              </div>

              <div className="pt-3 border-t border-zinc-100 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#ed2690]">
                    Product Images ({(editing.gallery || []).length})
                  </div>
                  <input
                    type="file"
                    accept=".png,.jpg,.jpeg,.webp"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) {
                        uploadImage(f, (url) => {
                          const nextGallery = [...(editing.gallery || []), { url, alt: editing.name, label: "" }];
                          setEditing({
                            ...editing,
                            primaryImage: nextGallery[0]?.url || url,
                            gallery: nextGallery,
                          });
                        });
                      }
                    }}
                    className="text-[11px] text-zinc-600 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:text-[11px] file:font-bold file:bg-zinc-900 file:text-white cursor-pointer"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(editing.gallery || []).map((g, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl border border-zinc-200 bg-zinc-50/60 flex gap-3 items-start">
                      <div className="relative w-20 h-20 rounded-lg border border-zinc-200 overflow-hidden bg-white shrink-0">
                        <img src={g.url} alt={g.alt || editing.name} className="w-full h-full object-contain p-1" />
                      </div>
                      <div className="flex-1 space-y-1.5 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-zinc-500">
                            {idx === 0 ? "Primary Image" : `Image #${idx + 1}`}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const next = [...(editing.gallery || [])];
                              next.splice(idx, 1);
                              setEditing({
                                ...editing,
                                primaryImage: next[0]?.url || "",
                                gallery: next,
                              });
                            }}
                            className="text-red-500 hover:text-red-700 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <input
                          type="text"
                          value={g.label || ""}
                          placeholder="Image Title"
                          onChange={(e) => {
                            const next = [...(editing.gallery || [])];
                            next[idx] = { ...next[idx], label: e.target.value };
                            setEditing({ ...editing, gallery: next });
                          }}
                          className="w-full px-2.5 py-1 rounded-lg border border-zinc-200 bg-white text-xs"
                        />
                        <input
                          type="text"
                          value={g.alt || ""}
                          placeholder="Image Alt Text"
                          onChange={(e) => {
                            const next = [...(editing.gallery || [])];
                            next[idx] = { ...next[idx], alt: e.target.value };
                            setEditing({ ...editing, gallery: next });
                          }}
                          className="w-full px-2.5 py-1 rounded-lg border border-zinc-200 bg-white text-xs"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-zinc-100 space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#ed2690]">Specifications</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    ["foldedLength", "Folded Length"],
                    ["weight", "Weight"],
                    ["arcSpan", "Arc Span"],
                    ["mechanism", "Mechanism"],
                    ["ribCount", "Rib Count"],
                    ["ribMaterial", "Rib Material"],
                    ["shaftMaterial", "Shaft Material"],
                    ["canopyMaterial", "Canopy Material"],
                    ["coating", "Coating"],
                  ].map(([k, label]) => (
                    <div key={k}>
                      <label className="block text-[9px] font-bold uppercase text-zinc-400 mb-0.5">{label}</label>
                      <input
                        type="text"
                        value={(editing.specifications as Record<string, string> | undefined)?.[k] || ""}
                        onChange={(e) => updateSpec(k, e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-zinc-200 text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-zinc-100 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#ed2690]">Features &amp; Highlights</span>
                  <button
                    type="button"
                    onClick={() => setEditing({ ...editing, features: [...(editing.features || []), ""] })}
                    className="text-[11px] font-bold text-[#ed2690] hover:underline cursor-pointer"
                  >
                    + Add Feature
                  </button>
                </div>
                {(editing.features || []).map((feat, idx) => (
                  <div key={idx} className="flex gap-2 items-center">
                    <input
                      type="text"
                      value={feat}
                      placeholder="e.g. Brand: ESERIES or 10 Reinforced Ribs"
                      onChange={(e) => {
                        const next = [...(editing.features || [])];
                        next[idx] = e.target.value;
                        setEditing({ ...editing, features: next });
                      }}
                      className="flex-1 px-3 py-1.5 rounded-xl border border-zinc-200 bg-white text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const next = [...(editing.features || [])];
                        next.splice(idx, 1);
                        setEditing({ ...editing, features: next });
                      }}
                      className="px-2 text-red-500 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-zinc-100 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#ed2690]">Product FAQs</span>
                  <button
                    type="button"
                    onClick={() => setEditing({ ...editing, faqs: [...(editing.faqs || []), { question: "", answer: "" }] })}
                    className="text-[11px] font-bold text-[#ed2690] cursor-pointer"
                  >
                    + Add FAQ
                  </button>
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

              <div className="pt-3 border-t border-zinc-100 space-y-2.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#ed2690]">Product Banner</div>
                <div className="flex items-center gap-3">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const fd = new FormData();
                      fd.append("file", file);
                      const res = await fetch("/api/upload", { method: "POST", body: fd });
                      const json = await res.json();
                      if (json?.url) setEditing({ ...editing, bannerImage: json.url });
                    }}
                    className="text-xs file:mr-3 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-[#ed2690]/10 file:text-[#ed2690] hover:file:bg-[#ed2690]/20 cursor-pointer"
                  />
                  {editing.bannerImage && (
                    <img src={editing.bannerImage} alt={editing.bannerImageAlt || "Banner"} className="w-20 h-12 rounded-lg object-cover border border-zinc-200" />
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Banner Title</label>
                    <input
                      type="text"
                      value={editing.bannerTitle || ""}
                      onChange={(e) => setEditing({ ...editing, bannerTitle: e.target.value })}
                      className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Banner Image Title</label>
                    <input
                      type="text"
                      value={editing.bannerImageTitle || ""}
                      onChange={(e) => setEditing({ ...editing, bannerImageTitle: e.target.value })}
                      className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Banner Image Alt Text</label>
                    <input
                      type="text"
                      value={editing.bannerImageAlt || ""}
                      onChange={(e) => setEditing({ ...editing, bannerImageAlt: e.target.value })}
                      className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Banner Description</label>
                    <input
                      type="text"
                      value={editing.bannerDescription || ""}
                      onChange={(e) => setEditing({ ...editing, bannerDescription: e.target.value })}
                      className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-zinc-100 space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#ed2690]">SEO & Meta</div>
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
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">OG Image URL</label>
                    <input
                      type="text"
                      value={editing.seo?.ogImage || ""}
                      onChange={(e) => setEditing({ ...editing, seo: { ...(editing.seo || {}), ogImage: e.target.value } })}
                      placeholder="/products/..."
                      className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Meta Keywords (comma-separated)</label>
                  <input
                    type="text"
                    value={Array.isArray(editing.seo?.keywords) ? editing.seo.keywords.join(", ") : (editing.seo?.keywords || "")}
                    onChange={(e) => setEditing({ ...editing, seo: { ...(editing.seo || {}), keywords: e.target.value.split(",").map((k: string) => k.trim()).filter(Boolean) } })}
                    placeholder="e.g. automatic umbrella, gents umbrella, windproof"
                    className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs"
                  />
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
                    placeholder='{"@context":"https://schema.org","@type":"Product","name":"..."}'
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
                  <input type="checkbox" checked={Boolean(editing.isFeatured)} onChange={(e) => setEditing({ ...editing, isFeatured: e.target.checked })} />
                  Featured
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={Boolean(editing.isBestseller)} onChange={(e) => setEditing({ ...editing, isBestseller: e.target.checked })} />
                  Bestseller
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
        title="Delete Product"
        itemName={deleteTarget?.name}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </DashboardShell>
  );
}
