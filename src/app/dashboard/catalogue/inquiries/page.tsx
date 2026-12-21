"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Eye, Trash2, MessageSquareText, ExternalLink } from "lucide-react";
import DashboardShell from "@/components/dashboard/DashboardShell";
import AdvancedDataTable from "@/components/dashboard/AdvancedDataTable";
import DeleteConfirmModal from "@/components/dashboard/DeleteConfirmModal";
import { useToast } from "@/components/dashboard/ToastProvider";

interface ProductInquiryRow {
  _id: string;
  name: string;
  email?: string;
  phone?: string;
  company?: string;
  quantity?: string;
  message?: string;
  productName?: string;
  productSlug?: string;
  modelCode?: string;
  categoryName?: string;
  sourcePath?: string;
  status?: string;
  createdAt?: string;
}

export default function AdminProductInquiriesPage() {
  const router = useRouter();
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState("");
  const [homeContent, setHomeContent] = useState<Record<string, { enabled?: boolean }>>({});
  const [inquiries, setInquiries] = useState<ProductInquiryRow[]>([]);
  const [viewing, setViewing] = useState<ProductInquiryRow | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ProductInquiryRow | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [authRes, hcRes, inqRes] = await Promise.all([
        fetch("/api/auth/me"),
        fetch("/api/home-content"),
        fetch("/api/product-inquiries"),
      ]);
      if (!authRes.ok) {
        router.push("/login");
        return;
      }
      const authJson = await authRes.json();
      setUserEmail(authJson.email || "admin@jyotiumbrella.com");
      if (hcRes.ok) setHomeContent(await hcRes.json());
      if (inqRes.ok) {
        const json = await inqRes.json();
        setInquiries(json.data || []);
      }
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function handleStatusChange(id: string, status: string) {
    const res = await fetch("/api/product-inquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ _id: id, status }),
    });
    if (res.ok) {
      toast.success("Status updated");
      loadData();
    } else {
      toast.error("Failed to update status");
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    const res = await fetch(`/api/product-inquiries?id=${encodeURIComponent(deleteTarget._id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      toast.success("Inquiry deleted");
      setDeleteTarget(null);
      loadData();
    } else {
      toast.error("Failed to delete inquiry");
    }
  }

  const columns = [
    {
      key: "name",
      header: "Customer",
      sortable: true,
      render: (row: ProductInquiryRow) => (
        <div>
          <div className="text-xs font-bold text-zinc-900">{row.name}</div>
          <div className="text-[11px] text-zinc-500">{row.phone || row.email || "—"}</div>
        </div>
      ),
    },
    {
      key: "productName",
      header: "Product",
      sortable: true,
      render: (row: ProductInquiryRow) => (
        <div>
          <div className="text-xs font-semibold text-zinc-900">{row.productName || "—"}</div>
          <div className="text-[11px] text-zinc-500">{row.categoryName || ""}</div>
        </div>
      ),
    },
    {
      key: "sourcePath",
      header: "Source Path",
      render: (row: ProductInquiryRow) =>
        row.sourcePath ? (
          <a
            href={row.sourcePath}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-mono text-[#ed2690] hover:underline"
          >
            {row.sourcePath}
            <ExternalLink className="w-3 h-3" />
          </a>
        ) : (
          <span className="text-xs text-zinc-400">—</span>
        ),
    },
    {
      key: "quantity",
      header: "Qty",
      render: (row: ProductInquiryRow) => <span className="text-xs text-zinc-700">{row.quantity || "—"}</span>,
    },
    {
      key: "status",
      header: "Status",
      render: (row: ProductInquiryRow) => (
        <select
          value={row.status || "New"}
          onChange={(e) => handleStatusChange(row._id, e.target.value)}
          className="px-2 py-1 rounded-lg border border-zinc-200 text-xs font-semibold bg-white"
        >
          <option value="New">New</option>
          <option value="In Progress">In Progress</option>
          <option value="Quoted">Quoted</option>
          <option value="Closed">Closed</option>
        </select>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      align: "right" as const,
      render: (row: ProductInquiryRow) => (
        <div className="inline-flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewing(row)}
            className="p-1.5 rounded-lg border border-zinc-200 text-zinc-600 hover:text-[#ed2690] hover:border-[#ed2690]/40 cursor-pointer"
            title="View details"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(row)}
            className="p-1.5 rounded-lg border border-zinc-200 text-zinc-600 hover:text-red-600 hover:border-red-200 cursor-pointer"
            title="Delete"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <DashboardShell userEmail={userEmail} content={homeContent}>
      <div className="bg-white rounded-2xl border border-zinc-200/80 shadow-xs p-4 sm:p-5">
        <div className="flex items-center gap-2 mb-4">
          <MessageSquareText className="w-4 h-4 text-[#ed2690]" />
          <h2 className="text-sm font-bold text-zinc-900">All Product Inquiries ({inquiries.length})</h2>
        </div>
        <AdvancedDataTable
          data={inquiries}
          columns={columns}
          searchPlaceholder="Search by customer, product, or path..."
          searchFilter={(r, q) =>
            `${r.name} ${r.email || ""} ${r.phone || ""} ${r.productName || ""} ${r.sourcePath || ""}`
              .toLowerCase()
              .includes(q.toLowerCase())
          }
        />
      </div>

      {viewing && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setViewing(null)}
        >
          <div
            className="bg-white rounded-2xl border border-zinc-200 shadow-2xl w-full max-w-lg p-6 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-bold text-zinc-900">Inquiry Details</h3>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div><span className="text-zinc-500 block">Name</span><strong>{viewing.name}</strong></div>
              <div><span className="text-zinc-500 block">Phone</span><strong>{viewing.phone || "—"}</strong></div>
              <div><span className="text-zinc-500 block">Email</span><strong>{viewing.email || "—"}</strong></div>
              <div><span className="text-zinc-500 block">Company</span><strong>{viewing.company || "—"}</strong></div>
              <div><span className="text-zinc-500 block">Product</span><strong>{viewing.productName || "—"}</strong></div>
              <div><span className="text-zinc-500 block">Quantity</span><strong>{viewing.quantity || "—"}</strong></div>
              <div className="col-span-2"><span className="text-zinc-500 block">Source Path</span><strong className="font-mono text-[#ed2690]">{viewing.sourcePath || "—"}</strong></div>
              <div className="col-span-2"><span className="text-zinc-500 block">Message</span><p className="mt-1 text-zinc-700 whitespace-pre-line">{viewing.message || "—"}</p></div>
            </div>
            <div className="pt-3 flex justify-end">
              <button type="button" onClick={() => setViewing(null)} className="px-4 py-1.5 rounded-xl bg-zinc-900 text-white text-xs font-bold cursor-pointer">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <DeleteConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Inquiry"
        itemName={deleteTarget?.name}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </DashboardShell>
  );
}
