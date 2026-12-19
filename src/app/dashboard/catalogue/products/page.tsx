"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Pencil, Trash2, X, Save } from "lucide-react";
import DashboardShell from "@/components/dashboard/DashboardShell";
import AdvancedDataTable from "@/components/dashboard/AdvancedDataTable";
import DeleteConfirmModal from "@/components/dashboard/DeleteConfirmModal";
import { useToast } from "@/components/dashboard/ToastProvider";

interface ProductRow {
  _id: string;
  name: string;
  slug: string;
  modelCode?: string;
  srNo?: string;
  brand?: string;
  categorySlug?: string;
  isActive?: boolean;
}

export default function AdminProductsPage() {
  const router = useRouter();
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState("");
  const [homeContent, setHomeContent] = useState<Record<string, { enabled?: boolean }>>({});
  const [products, setProducts] = useState<ProductRow[]>([]);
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
        const [hRes] = await Promise.all([fetch("/api/home-content"), loadData()]);
        if (hRes.ok) setHomeContent(await hRes.json());
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [router]);

  const handleSave = async () => {
    if (!editing?.slug) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/products/${editing.slug}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: editing.name,
          brand: editing.brand,
          isActive: editing.isActive !== false,
        }),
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

  return (
    <DashboardShell userEmail={userEmail} content={homeContent}>
      <AdvancedDataTable
        title={`Products (${products.length})`}
        subtitle="Manage umbrella catalogue products, brands, and visibility."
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
                  {r.modelCode || r.srNo || "—"} • /{r.slug}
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
                {r.brand || "Jyoti Brand"}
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
                  onClick={() => setEditing(r)}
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
          <div className="w-full max-w-md rounded-2xl bg-white text-zinc-900 border border-zinc-200 shadow-2xl p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
              <h3 className="text-sm font-bold">Edit Product</h3>
              <button type="button" onClick={() => setEditing(null)} className="p-1 text-zinc-400 hover:text-zinc-700 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Name</label>
              <input
                type="text"
                value={editing.name || ""}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Brand</label>
              <input
                type="text"
                value={editing.brand || ""}
                onChange={(e) => setEditing({ ...editing, brand: e.target.value })}
                className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs"
              />
            </div>
            <label className="inline-flex items-center gap-1.5 text-xs cursor-pointer">
              <input
                type="checkbox"
                checked={editing.isActive !== false}
                onChange={(e) => setEditing({ ...editing, isActive: e.target.checked })}
              />
              Active
            </label>
            <div className="pt-3 border-t border-zinc-100 flex justify-end gap-2">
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
