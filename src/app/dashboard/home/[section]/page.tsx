"use client";

import { useEffect, useState, useMemo } from "react";
import dynamic from "next/dynamic";
import { useParams, useRouter } from "next/navigation";
import * as LucideIcons from "lucide-react";
import {
  Save,
  Loader2,
  CheckCircle2,
  Eye,
  EyeOff,
  Box,
  Plus,
  Trash2,
  Pencil,
  X,
} from "lucide-react";
import DashboardShell, { HOME_SECTIONS } from "@/components/dashboard/DashboardShell";
import DeleteConfirmModal from "@/components/dashboard/DeleteConfirmModal";

const JoditEditor = dynamic(() => import("jodit-react"), { ssr: false });
const UmbrellaPreview3D = dynamic(
  () => import("@/components/canvas/UmbrellaPreview3D"),
  { ssr: false }
);

interface StatItem {
  value: string;
  label: string;
}

interface CategoryEntry {
  id: string;
  name: string;
  slug?: string;
  headline: string;
  description: string;
  tag: string;
  link: string;
  modelPath: string;
  modelColor: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  canonicalUrl?: string;
  schemaMarkup?: string;
  faqs?: { question: string; answer: string }[];
}

interface BrandEntry {
  id: number;
  name: string;
  logo: string;
  tagline: string;
  description: string;
  category: string;
  bullets?: string[];
  showcaseImage?: string;
}

interface TestimonialEntry {
  id: string;
  name: string;
  role: string;
  location: string;
  productPurchased: string;
  rating: number;
  highlight: string;
  review: string;
  badge: string;
}

interface WhyCardEntry {
  tag: string;
  iconName: string;
  title: string;
  description: string;
}

interface BlogPostEntry {
  id: number;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  date: string;
  image: string;
  content?: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  canonicalUrl?: string;
  schemaMarkup?: string;
  faqs?: { question: string; answer: string }[];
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
  categories?: CategoryEntry[];
  brands?: BrandEntry[];
  items?: TestimonialEntry[];
  cards?: WhyCardEntry[];
  trustItems?: { iconName: string; text: string }[];
  posts?: BlogPostEntry[];
  contactWidget?: {
    enabled?: boolean;
    title?: string;
    subtitle?: string;
    buttonText?: string;
    successMessage?: string;
  };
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
  const [pendingDelete, setPendingDelete] = useState<{ label: string; onConfirm: () => void } | null>(null);
  const [uploading, setUploading] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");
  const [editingCatIdx, setEditingCatIdx] = useState<number | null>(null);
  const [editingBrandIdx, setEditingBrandIdx] = useState<number | null>(null);
  const [editingTestIdx, setEditingTestIdx] = useState<number | null>(null);
  const [editingWhyIdx, setEditingWhyIdx] = useState<number | null>(null);
  const [editingBlogIdx, setEditingBlogIdx] = useState<number | null>(null);

  useEffect(() => {
    if (editingCatIdx !== null || editingBrandIdx !== null || editingTestIdx !== null || editingWhyIdx !== null || editingBlogIdx !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [editingCatIdx, editingBrandIdx, editingTestIdx, editingWhyIdx, editingBlogIdx]);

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

  const addCategory = () => {
    const list = data.categories || [];
    const nextId = String(list.length + 1).padStart(2, "0");
    const newList = [
      ...list,
      {
        id: nextId,
        name: "NEW CATEGORY",
        slug: "new-category",
        headline: "COLLECTION HEADLINE",
        description: "",
        tag: "COLLECTION",
        link: "/products",
        modelPath: "/models/aether-umbrella.glb",
        modelColor: "#18181b",
        metaTitle: "",
        metaDescription: "",
        metaKeywords: "",
      },
    ];
    updateField("categories", newList);
    setEditingCatIdx(newList.length - 1);
  };

  const removeCategory = (idx: number) => {
    const list = [...(data.categories || [])];
    list.splice(idx, 1);
    updateField("categories", list);
    if (editingCatIdx === idx) setEditingCatIdx(null);
  };

  const toSlug = (val: string) =>
    val
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  const updateCategory = (
    idx: number,
    field: keyof CategoryEntry,
    value: string
  ) => {
    const list = [...(data.categories || [])];
    const updated: CategoryEntry = { ...list[idx], [field]: value };
    if (field === "name") {
      updated.slug = toSlug(value);
    }
    list[idx] = updated;
    updateField("categories", list);
  };

  const handleCategoryGlbUpload = async (
    idx: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      if (res.ok) {
        const result = await res.json();
        updateCategory(idx, "modelPath", result.url);
      }
    } finally {
      setUploading(false);
    }
  };

  const addBrand = () => {
    const list = data.brands || [];
    const newList = [
      ...list,
      {
        id: list.length + 1,
        name: "New Brand",
        logo: "/images/brands/eseries.png",
        tagline: "Brand Tagline",
        description: "",
        category: "Collection",
      },
    ];
    updateField("brands", newList);
    setEditingBrandIdx(newList.length - 1);
  };

  const removeBrand = (idx: number) => {
    const list = [...(data.brands || [])];
    list.splice(idx, 1);
    updateField("brands", list);
    if (editingBrandIdx === idx) setEditingBrandIdx(null);
  };

  const updateBrand = (
    idx: number,
    field: keyof BrandEntry,
    value: string | number
  ) => {
    const list = [...(data.brands || [])];
    list[idx] = { ...list[idx], [field]: value };
    updateField("brands", list);
  };

  const handleBrandLogoUpload = async (
    idx: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      if (res.ok) {
        const result = await res.json();
        updateBrand(idx, "logo", result.url);
      }
    } finally {
      setUploading(false);
    }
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

  const addTestimonial = () => {
    const list = data.items || [];
    const newList = [
      ...list,
      {
        id: `REV-00${list.length + 1}`,
        name: "New Reviewer",
        role: "Partner / Customer",
        location: "India",
        productPurchased: "ESERIES",
        rating: 5,
        highlight: "Key Highlight",
        review: "",
        badge: "Verified Partner",
      },
    ];
    updateField("items", newList);
    setEditingTestIdx(newList.length - 1);
  };

  const removeTestimonial = (idx: number) => {
    const list = [...(data.items || [])];
    list.splice(idx, 1);
    updateField("items", list);
    if (editingTestIdx === idx) setEditingTestIdx(null);
  };

  const updateTestimonial = (
    idx: number,
    field: keyof TestimonialEntry,
    value: string | number
  ) => {
    const list = [...(data.items || [])];
    list[idx] = { ...list[idx], [field]: value };
    updateField("items", list);
  };

  const addWhyCard = () => {
    const list = data.cards || [];
    const newList = [
      ...list,
      {
        tag: String(list.length + 1).padStart(2, "0"),
        iconName: "ShieldCheck",
        title: "New Feature",
        description: "",
      },
    ];
    updateField("cards", newList);
    setEditingWhyIdx(newList.length - 1);
  };

  const removeWhyCard = (idx: number) => {
    const list = [...(data.cards || [])];
    list.splice(idx, 1);
    updateField("cards", list);
    if (editingWhyIdx === idx) setEditingWhyIdx(null);
  };

  const updateWhyCard = (
    idx: number,
    field: keyof WhyCardEntry,
    value: string
  ) => {
    const list = [...(data.cards || [])];
    list[idx] = { ...list[idx], [field]: value };
    updateField("cards", list);
  };

  const renderLucidePreview = (iconName: string) => {
    const icons = LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>;
    const pascal = iconName
      .trim()
      .split(/[-_\s]+/)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join("");
    const IconComp = icons[iconName] || icons[pascal] || LucideIcons.ShieldCheck;
    return <IconComp className="w-4 h-4 text-[#ed2690]" />;
  };

  const addBlogPost = () => {
    const list = data.posts || [];
    const newList = [
      ...list,
      {
        id: list.length + 1,
        slug: `new-blog-post-${list.length + 1}`,
        title: "New Blog Post",
        category: "Guide",
        readTime: "4 min read",
        excerpt: "",
        date: new Date().toISOString().slice(0, 10),
        image: "",
        content: "",
        metaTitle: "",
        metaDescription: "",
        metaKeywords: "",
        canonicalUrl: "",
        schemaMarkup: "",
      },
    ];
    updateField("posts", newList);
    setEditingBlogIdx(newList.length - 1);
  };

  const removeBlogPost = (idx: number) => {
    const list = [...(data.posts || [])];
    list.splice(idx, 1);
    updateField("posts", list);
    if (editingBlogIdx === idx) setEditingBlogIdx(null);
  };

  const updateBlogPost = (
    idx: number,
    field: keyof BlogPostEntry,
    value: unknown
  ) => {
    const list = [...(data.posts || [])];
    const updated: BlogPostEntry = { ...list[idx], [field]: value };
    if (field === "title" && typeof value === "string") {
      updated.slug = toSlug(value);
    }
    list[idx] = updated;
    updateField("posts", list);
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
          <textarea
            rows={3}
            value={data.subtitle}
            onChange={(e) => updateField("subtitle", e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50/50 text-[13px] focus:outline-none focus:ring-2 focus:ring-[#ed2690]/30 focus:border-[#ed2690]"
          />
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

        {key === "productCategories" && (
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                Collection Categories ({(data.categories || []).length})
              </label>
              <button
                type="button"
                onClick={addCategory}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-[#ed2690] text-white text-[11px] font-bold transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Category
              </button>
            </div>

            {/* Tabular Format */}
            <div className="overflow-x-auto rounded-xl border border-zinc-200">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-zinc-100/80 border-b border-zinc-200 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                    <th className="py-2.5 px-3">#</th>
                    <th className="py-2.5 px-3">Name</th>
                    <th className="py-2.5 px-3">Slug</th>
                    <th className="py-2.5 px-3">Headline</th>
                    <th className="py-2.5 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 bg-white">
                  {(data.categories || []).map((cat, idx) => (
                    <tr key={idx} className="hover:bg-zinc-50/70">
                      <td className="py-2.5 px-3 font-mono text-zinc-500">
                        {cat.id || String(idx + 1).padStart(2, "0")}
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-zinc-900">
                        {cat.name}
                      </td>
                      <td className="py-2.5 px-3 font-mono text-[11px] text-zinc-500">
                        {cat.slug || toSlug(cat.name)}
                      </td>
                      <td className="py-2.5 px-3 text-zinc-600 truncate max-w-[180px]">
                        {cat.headline}
                      </td>
                      <td className="py-2.5 px-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              setEditingCatIdx(editingCatIdx === idx ? null : idx)
                            }
                            title="Edit category"
                            className="w-7 h-7 rounded-lg bg-pink-50 text-[#ed2690] hover:bg-[#ed2690] hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setPendingDelete({
                                label: cat.name || `Category #${idx + 1}`,
                                onConfirm: () => removeCategory(idx),
                              })
                            }
                            title="Delete category"
                            className="w-7 h-7 rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Selected Category Modal */}
            {editingCatIdx !== null && data.categories?.[editingCatIdx] && (() => {
              const idx = editingCatIdx;
              const cat = data.categories[idx];
              return (
                <div
                  data-lenis-prevent="true"
                  className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
                  onClick={() => setEditingCatIdx(null)}
                >
                  <div
                    data-lenis-prevent="true"
                    className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl space-y-3"
                    onClick={(e) => e.stopPropagation()}
                  >
                  <div className="flex items-center justify-between pb-2 border-b border-zinc-100">
                    <span className="text-xs font-black text-zinc-900">
                      Editing: {cat.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => setEditingCatIdx(null)}
                      aria-label="Close modal"
                      className="w-7 h-7 rounded-lg bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-600 hover:text-zinc-900 cursor-pointer transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">
                        Category Name
                      </label>
                      <input
                        type="text"
                        value={cat.name}
                        onChange={(e) => updateCategory(idx, "name", e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">
                        Slug (Auto-generated)
                      </label>
                      <input
                        type="text"
                        value={cat.slug || toSlug(cat.name)}
                        onChange={(e) => updateCategory(idx, "slug", e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-zinc-50 font-mono text-[13px]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">
                        Headline
                      </label>
                      <input
                        type="text"
                        value={cat.headline}
                        onChange={(e) => updateCategory(idx, "headline", e.target.value)}
                        placeholder="Headline"
                        className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">
                        Collection Link
                      </label>
                      <input
                        type="text"
                        value={cat.link}
                        onChange={(e) => updateCategory(idx, "link", e.target.value)}
                        placeholder="Link (e.g. /brands/eseries/gents)"
                        className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={cat.description}
                      onChange={(e) => updateCategory(idx, "description", e.target.value)}
                      placeholder="Category description..."
                      className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                    />
                  </div>

                  {/* Meta Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">
                        Meta Title
                      </label>
                      <input
                        type="text"
                        value={cat.metaTitle || ""}
                        onChange={(e) => updateCategory(idx, "metaTitle", e.target.value)}
                        placeholder="Meta Title"
                        className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">
                        Meta Keywords
                      </label>
                      <input
                        type="text"
                        value={cat.metaKeywords || ""}
                        onChange={(e) => updateCategory(idx, "metaKeywords", e.target.value)}
                        placeholder="Meta Keywords (comma separated)"
                        className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">
                        Canonical Link
                      </label>
                      <input
                        type="text"
                        value={cat.canonicalUrl || ""}
                        onChange={(e) => updateCategory(idx, "canonicalUrl", e.target.value)}
                        placeholder="https://jyotiumbrella.com/brands/eseries/gents"
                        className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">
                        Meta Description
                      </label>
                      <textarea
                        rows={2}
                        value={cat.metaDescription || ""}
                        onChange={(e) => updateCategory(idx, "metaDescription", e.target.value)}
                        placeholder="Meta Description"
                        className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">
                        Schema (JSON-LD)
                      </label>
                      <textarea
                        rows={3}
                        value={cat.schemaMarkup || ""}
                        onChange={(e) => updateCategory(idx, "schemaMarkup", e.target.value)}
                        placeholder='{"@context": "https://schema.org", "@type": "CollectionPage"}'
                        className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white font-mono text-xs"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <input
                      type="file"
                      accept=".glb,.gltf"
                      onChange={(e) => handleCategoryGlbUpload(idx, e)}
                      className="text-xs text-zinc-600 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-pink-50 file:text-[#ed2690] cursor-pointer"
                    />
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase text-zinc-500">Color:</span>
                      <input
                        type="color"
                        value={cat.modelColor || "#18181b"}
                        onChange={(e) => updateCategory(idx, "modelColor", e.target.value)}
                        className="w-7 h-7 rounded border border-zinc-200 cursor-pointer"
                      />
                    </div>
                  </div>

                  {cat.modelPath && (
                    <div className="w-full max-w-[260px] h-[180px] rounded-xl bg-zinc-100 border border-zinc-200 overflow-hidden">
                      <UmbrellaPreview3D
                        modelPath={cat.modelPath}
                        color={cat.modelColor || "#18181b"}
                      />
                    </div>
                  )}

                  <div className="pt-3 border-t border-zinc-100 flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingCatIdx(null)}
                      className="px-4 py-2 rounded-xl border border-zinc-200 text-xs font-bold text-zinc-600 hover:bg-zinc-50 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await handleSave();
                        setEditingCatIdx(null);
                      }}
                      disabled={saving}
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#ed2690] hover:bg-zinc-900 text-white text-xs font-bold uppercase tracking-wider cursor-pointer disabled:opacity-60"
                    >
                      {saving ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Save className="w-3.5 h-3.5" />
                      )}
                      Save
                    </button>
                  </div>
                  </div>
                </div>
              );
            })()}

            {/* Blog Detail Sidebar Contact Us Widget Settings */}
            <div
              id="blog-inquiry-widget"
              className="mt-6 pt-6 border-t border-zinc-200 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-black text-zinc-900">
                    Blog Detail Contact Widget
                  </h3>
                  <p className="text-[11px] text-zinc-500">
                    Controls the Contact Us / Quick Inquiry card shown on blog detail pages.
                  </p>
                </div>
                <label className="inline-flex items-center gap-2 text-xs font-bold text-zinc-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={data.contactWidget?.enabled !== false}
                    onChange={(e) =>
                      updateField("contactWidget", {
                        ...(data.contactWidget || {}),
                        enabled: e.target.checked,
                      })
                    }
                    className="rounded border-zinc-300 text-[#ed2690] focus:ring-[#ed2690]"
                  />
                  Visible
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                    Widget Title
                  </label>
                  <input
                    type="text"
                    value={data.contactWidget?.title ?? "Contact Us"}
                    onChange={(e) =>
                      updateField("contactWidget", {
                        ...(data.contactWidget || {}),
                        title: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:border-[#ed2690]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                    Submit Button Text
                  </label>
                  <input
                    type="text"
                    value={data.contactWidget?.buttonText ?? "Submit Inquiry"}
                    onChange={(e) =>
                      updateField("contactWidget", {
                        ...(data.contactWidget || {}),
                        buttonText: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:border-[#ed2690]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                  Widget Description
                </label>
                <textarea
                  rows={2}
                  value={
                    data.contactWidget?.subtitle ??
                    "Have questions about our custom umbrellas or bulk corporate orders? Send us a quick message."
                  }
                  onChange={(e) =>
                    updateField("contactWidget", {
                      ...(data.contactWidget || {}),
                      subtitle: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:border-[#ed2690]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                  Success Message
                </label>
                <input
                  type="text"
                  value={
                    data.contactWidget?.successMessage ??
                    "Thank you! Your message has been received. Our specialists will contact you shortly."
                  }
                  onChange={(e) =>
                    updateField("contactWidget", {
                      ...(data.contactWidget || {}),
                      successMessage: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:border-[#ed2690]"
                />
              </div>
            </div>
          </div>
        )}

        {key === "ourBrands" && (
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                Brands ({(data.brands || []).length})
              </label>
              <button
                type="button"
                onClick={addBrand}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-[#ed2690] text-white text-[11px] font-bold transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Brand
              </button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-zinc-200">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-zinc-100/80 border-b border-zinc-200 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                    <th className="py-2.5 px-3">#</th>
                    <th className="py-2.5 px-3">Logo</th>
                    <th className="py-2.5 px-3">Brand Name</th>
                    <th className="py-2.5 px-3">Tagline</th>
                    <th className="py-2.5 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 bg-white">
                  {(data.brands || []).map((b, idx) => (
                    <tr key={idx} className="hover:bg-zinc-50/70">
                      <td className="py-2.5 px-3 font-mono text-zinc-500">{idx + 1}</td>
                      <td className="py-2.5 px-3">
                        <img
                          src={b.logo}
                          alt={b.name}
                          className="w-12 h-8 object-contain rounded bg-zinc-50 border border-zinc-200 p-0.5"
                        />
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-zinc-900">{b.name}</td>
                      <td className="py-2.5 px-3 text-zinc-600 truncate max-w-[180px]">{b.tagline}</td>
                      <td className="py-2.5 px-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setEditingBrandIdx(idx)}
                            title="Edit brand"
                            className="w-7 h-7 rounded-lg bg-pink-50 text-[#ed2690] hover:bg-[#ed2690] hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setPendingDelete({
                                label: `Brand #${idx + 1}`,
                                onConfirm: () => removeBrand(idx),
                              })
                            }
                            title="Delete brand"
                            className="w-7 h-7 rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {editingBrandIdx !== null && data.brands?.[editingBrandIdx] && (() => {
              const idx = editingBrandIdx;
              const b = data.brands[idx];
              return (
                <div
                  data-lenis-prevent="true"
                  className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
                  onClick={() => setEditingBrandIdx(null)}
                >
                  <div
                    data-lenis-prevent="true"
                    className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl space-y-3"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-zinc-100">
                      <span className="text-xs font-black text-zinc-900">
                        Editing Brand: {b.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => setEditingBrandIdx(null)}
                        aria-label="Close modal"
                        className="w-7 h-7 rounded-lg bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-600 hover:text-zinc-900 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">
                          Brand Name
                        </label>
                        <input
                          type="text"
                          value={b.name}
                          onChange={(e) => updateBrand(idx, "name", e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">
                          Category
                        </label>
                        <input
                          type="text"
                          value={b.category}
                          onChange={(e) => updateBrand(idx, "category", e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">
                        Tagline
                      </label>
                      <input
                        type="text"
                        value={b.tagline}
                        onChange={(e) => updateBrand(idx, "tagline", e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">
                        Description
                      </label>
                      <textarea
                        rows={3}
                        value={b.description}
                        onChange={(e) => updateBrand(idx, "description", e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-[10px] font-bold uppercase text-zinc-500">
                          Bullet Points
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            const next = Array.isArray((b as { bullets?: string[] }).bullets)
                              ? [...((b as { bullets?: string[] }).bullets || []), ""]
                              : [""];
                            updateBrand(idx, "bullets", next as unknown as string);
                          }}
                          className="text-[11px] font-bold text-[#ed2690] hover:underline cursor-pointer"
                        >
                          + Add Bullet
                        </button>
                      </div>
                      <div className="space-y-1.5">
                        {((b as { bullets?: string[] }).bullets || []).map((bullet: string, bIdx: number) => (
                          <div key={bIdx} className="flex gap-2 items-center">
                            <input
                              type="text"
                              value={bullet}
                              onChange={(e) => {
                                const next = [...((b as { bullets?: string[] }).bullets || [])];
                                next[bIdx] = e.target.value;
                                updateBrand(idx, "bullets", next as unknown as string);
                              }}
                              placeholder="Enter bullet point..."
                              className="flex-1 px-3 py-1.5 rounded-lg border border-zinc-200 bg-white text-[13px]"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const next = [...((b as { bullets?: string[] }).bullets || [])];
                                next.splice(bIdx, 1);
                                updateBrand(idx, "bullets", next as unknown as string);
                              }}
                              className="px-2 text-red-500 hover:text-red-700 cursor-pointer text-xs font-bold"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">
                        Brand Logo Image
                      </label>
                      <input
                        type="file"
                        accept=".png,.jpg,.jpeg,.webp,.svg"
                        onChange={(e) => handleBrandLogoUpload(idx, e)}
                        className="text-xs text-zinc-600 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-pink-50 file:text-[#ed2690] cursor-pointer"
                      />
                      {b.logo && (
                        <div className="mt-2 p-2 rounded-xl bg-zinc-50 border border-zinc-200 inline-block">
                          <img
                            src={b.logo}
                            alt={b.name}
                            className="w-28 h-16 object-contain"
                          />
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">
                        Brand Page Showcase Image (Optional)
                      </label>
                      <input
                        type="file"
                        accept=".png,.jpg,.jpeg,.webp,.svg"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const fd = new FormData();
                          fd.append("file", file);
                          const res = await fetch("/api/upload", { method: "POST", body: fd });
                          const json = await res.json();
                          if (json?.url) updateBrand(idx, "showcaseImage", json.url);
                        }}
                        className="text-xs text-zinc-600 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-pink-50 file:text-[#ed2690] cursor-pointer"
                      />
                      {b.showcaseImage && (
                        <div className="mt-2 p-2 rounded-xl bg-zinc-50 border border-zinc-200 inline-block">
                          <img
                            src={b.showcaseImage}
                            alt={`${b.name} showcase`}
                            className="w-32 h-20 object-contain"
                          />
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-zinc-100 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingBrandIdx(null)}
                        className="px-4 py-2 rounded-xl border border-zinc-200 text-xs font-bold text-zinc-600 hover:bg-zinc-50 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await handleSave();
                          setEditingBrandIdx(null);
                        }}
                        disabled={saving}
                        className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-[#ed2690] to-[#d41c7d] hover:from-zinc-900 hover:to-zinc-800 text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
                      >
                        {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Blog Detail Sidebar Contact Us Widget Settings */}
            <div
              id="blog-inquiry-widget"
              className="mt-6 pt-6 border-t border-zinc-200 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-black text-zinc-900">
                    Blog Detail Contact Widget
                  </h3>
                  <p className="text-[11px] text-zinc-500">
                    Controls the Contact Us / Quick Inquiry card shown on blog detail pages.
                  </p>
                </div>
                <label className="inline-flex items-center gap-2 text-xs font-bold text-zinc-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={data.contactWidget?.enabled !== false}
                    onChange={(e) =>
                      updateField("contactWidget", {
                        ...(data.contactWidget || {}),
                        enabled: e.target.checked,
                      })
                    }
                    className="rounded border-zinc-300 text-[#ed2690] focus:ring-[#ed2690]"
                  />
                  Visible
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                    Widget Title
                  </label>
                  <input
                    type="text"
                    value={data.contactWidget?.title ?? "Contact Us"}
                    onChange={(e) =>
                      updateField("contactWidget", {
                        ...(data.contactWidget || {}),
                        title: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:border-[#ed2690]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                    Submit Button Text
                  </label>
                  <input
                    type="text"
                    value={data.contactWidget?.buttonText ?? "Submit Inquiry"}
                    onChange={(e) =>
                      updateField("contactWidget", {
                        ...(data.contactWidget || {}),
                        buttonText: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:border-[#ed2690]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                  Widget Description
                </label>
                <textarea
                  rows={2}
                  value={
                    data.contactWidget?.subtitle ??
                    "Have questions about our custom umbrellas or bulk corporate orders? Send us a quick message."
                  }
                  onChange={(e) =>
                    updateField("contactWidget", {
                      ...(data.contactWidget || {}),
                      subtitle: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:border-[#ed2690]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                  Success Message
                </label>
                <input
                  type="text"
                  value={
                    data.contactWidget?.successMessage ??
                    "Thank you! Your message has been received. Our specialists will contact you shortly."
                  }
                  onChange={(e) =>
                    updateField("contactWidget", {
                      ...(data.contactWidget || {}),
                      successMessage: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:border-[#ed2690]"
                />
              </div>
            </div>
          </div>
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

        {key === "testimonials" && (
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                Testimonials ({(data.items || []).length})
              </label>
              <button
                type="button"
                onClick={addTestimonial}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-[#ed2690] text-white text-[11px] font-bold transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Testimonial
              </button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-zinc-200">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-zinc-100/80 border-b border-zinc-200 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                    <th className="py-2.5 px-3">ID</th>
                    <th className="py-2.5 px-3">Name</th>
                    <th className="py-2.5 px-3">Location</th>
                    <th className="py-2.5 px-3">Highlight</th>
                    <th className="py-2.5 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 bg-white">
                  {(data.items || []).map((t, idx) => (
                    <tr key={idx} className="hover:bg-zinc-50/70">
                      <td className="py-2.5 px-3 font-mono text-zinc-500">{t.id}</td>
                      <td className="py-2.5 px-3 font-semibold text-zinc-900">{t.name}</td>
                      <td className="py-2.5 px-3 text-zinc-600">{t.location}</td>
                      <td className="py-2.5 px-3 text-zinc-600 truncate max-w-[180px]">{t.highlight}</td>
                      <td className="py-2.5 px-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setEditingTestIdx(idx)}
                            title="Edit testimonial"
                            className="w-7 h-7 rounded-lg bg-pink-50 text-[#ed2690] hover:bg-[#ed2690] hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setPendingDelete({
                                label: `Testimonial #${idx + 1}`,
                                onConfirm: () => removeTestimonial(idx),
                              })
                            }
                            title="Delete testimonial"
                            className="w-7 h-7 rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {editingTestIdx !== null && data.items?.[editingTestIdx] && (() => {
              const idx = editingTestIdx;
              const t = data.items[idx];
              return (
                <div
                  data-lenis-prevent="true"
                  className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
                  onClick={() => setEditingTestIdx(null)}
                >
                  <div
                    data-lenis-prevent="true"
                    className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl space-y-3"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-zinc-100">
                      <span className="text-xs font-black text-zinc-900">
                        Editing Testimonial: {t.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => setEditingTestIdx(null)}
                        aria-label="Close modal"
                        className="w-7 h-7 rounded-lg bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-600 hover:text-zinc-900 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Name</label>
                        <input
                          type="text"
                          value={t.name}
                          onChange={(e) => updateTestimonial(idx, "name", e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Location</label>
                        <input
                          type="text"
                          value={t.location}
                          onChange={(e) => updateTestimonial(idx, "location", e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Rating (Stars)</label>
                        <select
                          value={t.rating || 5}
                          onChange={(e) => updateTestimonial(idx, "rating", Number(e.target.value))}
                          className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                        >
                          {[5, 4, 3, 2, 1].map((n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? "Star" : "Stars"}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Role / Company</label>
                        <input
                          type="text"
                          value={t.role}
                          onChange={(e) => updateTestimonial(idx, "role", e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Highlight</label>
                        <input
                          type="text"
                          value={t.highlight}
                          onChange={(e) => updateTestimonial(idx, "highlight", e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Review</label>
                        <textarea
                          rows={3}
                          value={t.review}
                          onChange={(e) => updateTestimonial(idx, "review", e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                        />
                      </div>
                    </div>

                    <div className="pt-3 border-t border-zinc-100 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingTestIdx(null)}
                        className="px-4 py-2 rounded-xl border border-zinc-200 text-xs font-bold text-zinc-600 hover:bg-zinc-50 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await handleSave();
                          setEditingTestIdx(null);
                        }}
                        disabled={saving}
                        className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-[#ed2690] to-[#d41c7d] hover:from-zinc-900 hover:to-zinc-800 text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
                      >
                        {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Blog Detail Sidebar Contact Us Widget Settings */}
            <div
              id="blog-inquiry-widget"
              className="mt-6 pt-6 border-t border-zinc-200 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-black text-zinc-900">
                    Blog Detail Contact Widget
                  </h3>
                  <p className="text-[11px] text-zinc-500">
                    Controls the Contact Us / Quick Inquiry card shown on blog detail pages.
                  </p>
                </div>
                <label className="inline-flex items-center gap-2 text-xs font-bold text-zinc-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={data.contactWidget?.enabled !== false}
                    onChange={(e) =>
                      updateField("contactWidget", {
                        ...(data.contactWidget || {}),
                        enabled: e.target.checked,
                      })
                    }
                    className="rounded border-zinc-300 text-[#ed2690] focus:ring-[#ed2690]"
                  />
                  Visible
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                    Widget Title
                  </label>
                  <input
                    type="text"
                    value={data.contactWidget?.title ?? "Contact Us"}
                    onChange={(e) =>
                      updateField("contactWidget", {
                        ...(data.contactWidget || {}),
                        title: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:border-[#ed2690]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                    Submit Button Text
                  </label>
                  <input
                    type="text"
                    value={data.contactWidget?.buttonText ?? "Submit Inquiry"}
                    onChange={(e) =>
                      updateField("contactWidget", {
                        ...(data.contactWidget || {}),
                        buttonText: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:border-[#ed2690]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                  Widget Description
                </label>
                <textarea
                  rows={2}
                  value={
                    data.contactWidget?.subtitle ??
                    "Have questions about our custom umbrellas or bulk corporate orders? Send us a quick message."
                  }
                  onChange={(e) =>
                    updateField("contactWidget", {
                      ...(data.contactWidget || {}),
                      subtitle: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:border-[#ed2690]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                  Success Message
                </label>
                <input
                  type="text"
                  value={
                    data.contactWidget?.successMessage ??
                    "Thank you! Your message has been received. Our specialists will contact you shortly."
                  }
                  onChange={(e) =>
                    updateField("contactWidget", {
                      ...(data.contactWidget || {}),
                      successMessage: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:border-[#ed2690]"
                />
              </div>
            </div>
          </div>
        )}

        {key === "whyChooseUs" && (
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                Why Choose Us Cards ({(data.cards || []).length})
              </label>
              <button
                type="button"
                onClick={addWhyCard}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-[#ed2690] text-white text-[11px] font-bold transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Card
              </button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-zinc-200">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-zinc-100/80 border-b border-zinc-200 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                    <th className="py-2.5 px-3">Tag</th>
                    <th className="py-2.5 px-3">Icon</th>
                    <th className="py-2.5 px-3">Title</th>
                    <th className="py-2.5 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 bg-white">
                  {(data.cards || []).map((c, idx) => (
                    <tr key={idx} className="hover:bg-zinc-50/70">
                      <td className="py-2.5 px-3 font-mono text-zinc-500">{c.tag}</td>
                      <td className="py-2.5 px-3">
                        <div className="inline-flex items-center gap-2">
                          <span className="w-7 h-7 rounded-lg bg-pink-50 flex items-center justify-center">
                            {renderLucidePreview(c.iconName)}
                          </span>
                          <span className="font-mono text-[11px] text-zinc-500">{c.iconName}</span>
                        </div>
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-zinc-900">{c.title}</td>
                      <td className="py-2.5 px-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setEditingWhyIdx(idx)}
                            title="Edit card"
                            className="w-7 h-7 rounded-lg bg-pink-50 text-[#ed2690] hover:bg-[#ed2690] hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setPendingDelete({
                                label: `Card #${idx + 1}`,
                                onConfirm: () => removeWhyCard(idx),
                              })
                            }
                            title="Delete card"
                            className="w-7 h-7 rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {editingWhyIdx !== null && data.cards?.[editingWhyIdx] && (() => {
              const idx = editingWhyIdx;
              const c = data.cards[idx];
              return (
                <div
                  data-lenis-prevent="true"
                  className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
                  onClick={() => setEditingWhyIdx(null)}
                >
                  <div
                    data-lenis-prevent="true"
                    className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl space-y-3"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-zinc-100">
                      <span className="text-xs font-black text-zinc-900">
                        Editing Card: {c.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => setEditingWhyIdx(null)}
                        aria-label="Close modal"
                        className="w-7 h-7 rounded-lg bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-600 hover:text-zinc-900 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Tag</label>
                        <input
                          type="text"
                          value={c.tag}
                          onChange={(e) => updateWhyCard(idx, "tag", e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">
                          Lucide Icon Name
                        </label>
                        <div className="flex items-center gap-2">
                          <span className="w-9 h-9 rounded-lg bg-pink-50 border border-pink-200 flex items-center justify-center shrink-0">
                            {renderLucidePreview(c.iconName)}
                          </span>
                          <input
                            type="text"
                            value={c.iconName}
                            onChange={(e) => updateWhyCard(idx, "iconName", e.target.value)}
                            placeholder="ShieldCheck, Gem, Sparkles..."
                            className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white font-mono text-[13px]"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Title</label>
                      <input
                        type="text"
                        value={c.title}
                        onChange={(e) => updateWhyCard(idx, "title", e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Description</label>
                      <textarea
                        rows={3}
                        value={c.description}
                        onChange={(e) => updateWhyCard(idx, "description", e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                      />
                    </div>

                    <div className="pt-3 border-t border-zinc-100 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingWhyIdx(null)}
                        className="px-4 py-2 rounded-xl border border-zinc-200 text-xs font-bold text-zinc-600 hover:bg-zinc-50 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await handleSave();
                          setEditingWhyIdx(null);
                        }}
                        disabled={saving}
                        className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-[#ed2690] to-[#d41c7d] hover:from-zinc-900 hover:to-zinc-800 text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
                      >
                        {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Blog Detail Sidebar Contact Us Widget Settings */}
            <div
              id="blog-inquiry-widget"
              className="mt-6 pt-6 border-t border-zinc-200 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-black text-zinc-900">
                    Blog Detail Contact Widget
                  </h3>
                  <p className="text-[11px] text-zinc-500">
                    Controls the Contact Us / Quick Inquiry card shown on blog detail pages.
                  </p>
                </div>
                <label className="inline-flex items-center gap-2 text-xs font-bold text-zinc-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={data.contactWidget?.enabled !== false}
                    onChange={(e) =>
                      updateField("contactWidget", {
                        ...(data.contactWidget || {}),
                        enabled: e.target.checked,
                      })
                    }
                    className="rounded border-zinc-300 text-[#ed2690] focus:ring-[#ed2690]"
                  />
                  Visible
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                    Widget Title
                  </label>
                  <input
                    type="text"
                    value={data.contactWidget?.title ?? "Contact Us"}
                    onChange={(e) =>
                      updateField("contactWidget", {
                        ...(data.contactWidget || {}),
                        title: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:border-[#ed2690]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                    Submit Button Text
                  </label>
                  <input
                    type="text"
                    value={data.contactWidget?.buttonText ?? "Submit Inquiry"}
                    onChange={(e) =>
                      updateField("contactWidget", {
                        ...(data.contactWidget || {}),
                        buttonText: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:border-[#ed2690]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                  Widget Description
                </label>
                <textarea
                  rows={2}
                  value={
                    data.contactWidget?.subtitle ??
                    "Have questions about our custom umbrellas or bulk corporate orders? Send us a quick message."
                  }
                  onChange={(e) =>
                    updateField("contactWidget", {
                      ...(data.contactWidget || {}),
                      subtitle: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:border-[#ed2690]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                  Success Message
                </label>
                <input
                  type="text"
                  value={
                    data.contactWidget?.successMessage ??
                    "Thank you! Your message has been received. Our specialists will contact you shortly."
                  }
                  onChange={(e) =>
                    updateField("contactWidget", {
                      ...(data.contactWidget || {}),
                      successMessage: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:border-[#ed2690]"
                />
              </div>
            </div>
          </div>
        )}

        {key === "cta" && (
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                Trust Indicators ({(data.trustItems || []).length})
              </label>
              <button
                type="button"
                onClick={() =>
                  updateField("trustItems", [
                    ...(data.trustItems || []),
                    { iconName: "ShieldCheck", text: "New Guarantee" },
                  ])
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-[#ed2690] text-white text-[11px] font-bold transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Item
              </button>
            </div>
            <div className="space-y-2">
              {(data.trustItems || []).map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2.5 rounded-xl border border-zinc-200 bg-zinc-50/50">
                  <span className="w-8 h-8 rounded-lg bg-pink-50 border border-pink-200 flex items-center justify-center shrink-0">
                    {renderLucidePreview(item.iconName)}
                  </span>
                  <input
                    type="text"
                    value={item.iconName}
                    onChange={(e) => {
                      const next = [...(data.trustItems || [])];
                      next[idx] = { ...next[idx], iconName: e.target.value };
                      updateField("trustItems", next);
                    }}
                    placeholder="Icon (Clock, ShieldCheck...)"
                    className="w-40 px-2.5 py-1.5 rounded-lg border border-zinc-200 bg-white font-mono text-xs"
                  />
                  <input
                    type="text"
                    value={item.text}
                    onChange={(e) => {
                      const next = [...(data.trustItems || [])];
                      next[idx] = { ...next[idx], text: e.target.value };
                      updateField("trustItems", next);
                    }}
                    placeholder="Indicator text"
                    className="flex-1 px-2.5 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const next = [...(data.trustItems || [])];
                      next.splice(idx, 1);
                      updateField("trustItems", next);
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

        {key === "blogs" && (
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                Blog Posts ({(data.posts || []).length})
              </label>
              <button
                type="button"
                onClick={addBlogPost}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-[#ed2690] text-white text-[11px] font-bold transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Blog
              </button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-zinc-200">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-zinc-100/80 border-b border-zinc-200 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                    <th className="py-2.5 px-3">#</th>
                    <th className="py-2.5 px-3">Title</th>
                    <th className="py-2.5 px-3">Slug</th>
                    <th className="py-2.5 px-3">Category</th>
                    <th className="py-2.5 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 bg-white">
                  {(data.posts || []).map((b, idx) => (
                    <tr key={idx} className="hover:bg-zinc-50/70">
                      <td className="py-2.5 px-3 font-mono text-zinc-500">{idx + 1}</td>
                      <td className="py-2.5 px-3 font-semibold text-zinc-900">{b.title}</td>
                      <td className="py-2.5 px-3 font-mono text-[11px] text-zinc-500">{b.slug}</td>
                      <td className="py-2.5 px-3 text-zinc-600">{b.category}</td>
                      <td className="py-2.5 px-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setEditingBlogIdx(idx)}
                            title="Edit blog"
                            className="w-7 h-7 rounded-lg bg-pink-50 text-[#ed2690] hover:bg-[#ed2690] hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setPendingDelete({
                                label: `Blog #${idx + 1}`,
                                onConfirm: () => removeBlogPost(idx),
                              })
                            }
                            title="Delete blog"
                            className="w-7 h-7 rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {editingBlogIdx !== null && data.posts?.[editingBlogIdx] && (() => {
              const idx = editingBlogIdx;
              const b = data.posts[idx];
              return (
                <div
                  data-lenis-prevent="true"
                  className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
                  onClick={() => setEditingBlogIdx(null)}
                >
                  <div
                    data-lenis-prevent="true"
                    className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl space-y-3"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-zinc-100">
                      <span className="text-xs font-black text-zinc-900">
                        Editing Blog: {b.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => setEditingBlogIdx(null)}
                        aria-label="Close modal"
                        className="w-7 h-7 rounded-lg bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-600 hover:text-zinc-900 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Title</label>
                        <input
                          type="text"
                          value={b.title}
                          onChange={(e) => updateBlogPost(idx, "title", e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Slug (Auto-generated)</label>
                        <input
                          type="text"
                          value={b.slug}
                          onChange={(e) => updateBlogPost(idx, "slug", e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-zinc-50 font-mono text-[13px]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Category</label>
                        <input
                          type="text"
                          value={b.category}
                          onChange={(e) => updateBlogPost(idx, "category", e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Read Time</label>
                        <input
                          type="text"
                          value={b.readTime}
                          onChange={(e) => updateBlogPost(idx, "readTime", e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Date</label>
                        <input
                          type="date"
                          value={b.date}
                          onChange={(e) => updateBlogPost(idx, "date", e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Image URL / Upload</label>
                        <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center">
                          <input
                            type="text"
                            value={b.image}
                            onChange={(e) => updateBlogPost(idx, "image", e.target.value)}
                            placeholder="https://... or upload below"
                            className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                          />
                          <input
                            type="file"
                            accept=".png,.jpg,.jpeg,.webp"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              setUploading(true);
                              try {
                                const fd = new FormData();
                                fd.append("file", file);
                                const res = await fetch("/api/upload", { method: "POST", body: fd });
                                if (res.ok) {
                                  const r = await res.json();
                                  updateBlogPost(idx, "image", r.url);
                                }
                              } finally {
                                setUploading(false);
                              }
                            }}
                            className="text-xs text-zinc-600 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-pink-50 file:text-[#ed2690] cursor-pointer shrink-0"
                          />
                        </div>
                        {b.image && (
                          <div className="mt-2 p-2 rounded-xl bg-zinc-50 border border-zinc-200 inline-block">
                            <img
                              src={b.image}
                              alt={b.title || "Blog preview"}
                              className="w-40 h-24 object-cover rounded-lg"
                            />
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Excerpt</label>
                      <textarea
                        rows={2}
                        value={b.excerpt}
                        onChange={(e) => updateBlogPost(idx, "excerpt", e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Content (HTML / Details)</label>
                      <div className="rounded-lg overflow-hidden border border-zinc-200">
                        <JoditEditor
                          value={b.content || ""}
                          config={joditConfig}
                          onBlur={(newContent) => updateBlogPost(idx, "content", newContent)}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Meta Title</label>
                        <input
                          type="text"
                          value={b.metaTitle || ""}
                          onChange={(e) => updateBlogPost(idx, "metaTitle", e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Meta Keywords</label>
                        <input
                          type="text"
                          value={b.metaKeywords || ""}
                          onChange={(e) => updateBlogPost(idx, "metaKeywords", e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Canonical Link</label>
                        <input
                          type="text"
                          value={b.canonicalUrl || ""}
                          onChange={(e) => updateBlogPost(idx, "canonicalUrl", e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Meta Description</label>
                        <textarea
                          rows={2}
                          value={b.metaDescription || ""}
                          onChange={(e) => updateBlogPost(idx, "metaDescription", e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-[13px]"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Schema (JSON-LD)</label>
                        <textarea
                          rows={2}
                          value={b.schemaMarkup || ""}
                          onChange={(e) => updateBlogPost(idx, "schemaMarkup", e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white font-mono text-xs"
                        />
                      </div>
                    </div>

                    {/* Per-Blog FAQs */}
                    <div className="pt-2 space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="block text-[10px] font-bold uppercase text-zinc-500">
                          Blog FAQs ({(b.faqs || []).length})
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            updateBlogPost(idx, "faqs", [
                              ...(b.faqs || []),
                              { question: "", answer: "" },
                            ])
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-[#ed2690] text-white text-[10px] font-bold cursor-pointer"
                        >
                          <Plus className="w-3 h-3" /> Add FAQ
                        </button>
                      </div>
                      {(b.faqs || []).map((fq, fIdx) => (
                        <div key={fIdx} className="p-2.5 rounded-xl border border-zinc-200 bg-zinc-50/60 space-y-2">
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={fq.question}
                              onChange={(e) => {
                                const next = [...(b.faqs || [])];
                                next[fIdx] = { ...next[fIdx], question: e.target.value };
                                updateBlogPost(idx, "faqs", next);
                              }}
                              placeholder="FAQ Question"
                              className="flex-1 px-2.5 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const next = [...(b.faqs || [])];
                                next.splice(fIdx, 1);
                                updateBlogPost(idx, "faqs", next);
                              }}
                              className="w-7 h-7 rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white inline-flex items-center justify-center cursor-pointer shrink-0"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <textarea
                            rows={2}
                            value={fq.answer}
                            onChange={(e) => {
                              const next = [...(b.faqs || [])];
                              next[fIdx] = { ...next[fIdx], answer: e.target.value };
                              updateBlogPost(idx, "faqs", next);
                            }}
                            placeholder="FAQ Answer"
                            className="w-full px-2.5 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs"
                          />
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-zinc-100 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingBlogIdx(null)}
                        className="px-4 py-2 rounded-xl border border-zinc-200 text-xs font-bold text-zinc-600 hover:bg-zinc-50 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await handleSave();
                          setEditingBlogIdx(null);
                        }}
                        disabled={saving}
                        className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-[#ed2690] to-[#d41c7d] hover:from-zinc-900 hover:to-zinc-800 text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
                      >
                        {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Blog Detail Sidebar Contact Us Widget Settings */}
            <div
              id="blog-inquiry-widget"
              className="mt-6 pt-6 border-t border-zinc-200 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-black text-zinc-900">
                    Blog Detail Contact Widget
                  </h3>
                  <p className="text-[11px] text-zinc-500">
                    Controls the Contact Us / Quick Inquiry card shown on blog detail pages.
                  </p>
                </div>
                <label className="inline-flex items-center gap-2 text-xs font-bold text-zinc-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={data.contactWidget?.enabled !== false}
                    onChange={(e) =>
                      updateField("contactWidget", {
                        ...(data.contactWidget || {}),
                        enabled: e.target.checked,
                      })
                    }
                    className="rounded border-zinc-300 text-[#ed2690] focus:ring-[#ed2690]"
                  />
                  Visible
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                    Widget Title
                  </label>
                  <input
                    type="text"
                    value={data.contactWidget?.title ?? "Contact Us"}
                    onChange={(e) =>
                      updateField("contactWidget", {
                        ...(data.contactWidget || {}),
                        title: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:border-[#ed2690]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                    Submit Button Text
                  </label>
                  <input
                    type="text"
                    value={data.contactWidget?.buttonText ?? "Submit Inquiry"}
                    onChange={(e) =>
                      updateField("contactWidget", {
                        ...(data.contactWidget || {}),
                        buttonText: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:border-[#ed2690]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                  Widget Description
                </label>
                <textarea
                  rows={2}
                  value={
                    data.contactWidget?.subtitle ??
                    "Have questions about our custom umbrellas or bulk corporate orders? Send us a quick message."
                  }
                  onChange={(e) =>
                    updateField("contactWidget", {
                      ...(data.contactWidget || {}),
                      subtitle: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:border-[#ed2690]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                  Success Message
                </label>
                <input
                  type="text"
                  value={
                    data.contactWidget?.successMessage ??
                    "Thank you! Your message has been received. Our specialists will contact you shortly."
                  }
                  onChange={(e) =>
                    updateField("contactWidget", {
                      ...(data.contactWidget || {}),
                      successMessage: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:border-[#ed2690]"
                />
              </div>
            </div>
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
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#ed2690] to-[#d41c7d] hover:from-zinc-900 hover:to-zinc-800 text-white text-xs font-semibold tracking-wide shadow-lg shadow-[#ed2690]/25 hover:shadow-zinc-900/20 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-60"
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

      <DeleteConfirmModal
        open={Boolean(pendingDelete)}
        title="Confirm Deletion"
        itemName={pendingDelete?.label}
        description="Are you sure you want to delete this item? This action cannot be undone."
        onConfirm={() => {
          pendingDelete?.onConfirm();
          setPendingDelete(null);
        }}
        onCancel={() => setPendingDelete(null)}
      />
    </DashboardShell>
  );
}
