"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Trash2, MessageSquare } from "lucide-react";
import DashboardShell from "@/components/dashboard/DashboardShell";
import DeleteConfirmModal from "@/components/dashboard/DeleteConfirmModal";

interface InquiryItem {
  _id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  source: string;
  createdAt: string;
}

export default function DashboardInquiriesPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState("");
  const [content, setContent] = useState<Record<string, { enabled?: boolean }>>({});
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);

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

        const [contentRes, inqRes] = await Promise.all([
          fetch("/api/home-content"),
          fetch("/api/inquiries", { cache: "no-store" }),
        ]);
        if (contentRes.ok) setContent(await contentRes.json());
        if (inqRes.ok) setInquiries(await inqRes.json());
      } catch {
        router.replace("/login");
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [router]);

  const [deleteTarget, setDeleteTarget] = useState<InquiryItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/inquiries?id=${encodeURIComponent(deleteTarget._id)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setInquiries((prev) => prev.filter((item) => item._id !== deleteTarget._id));
        setDeleteTarget(null);
      }
    } finally {
      setDeleting(false);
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
    <DashboardShell userEmail={userEmail} content={content}>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-zinc-900 tracking-tight flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-[#ed2690]" />
            Inquiries ({inquiries.length})
          </h1>
          <p className="text-[11px] text-zinc-500 mt-0.5">
            Customer and wholesale inquiries submitted from the website.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-zinc-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-zinc-100/80 border-b border-zinc-200 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                <th className="py-3 px-4">#</th>
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Phone</th>
                <th className="py-3 px-4">Message</th>
                <th className="py-3 px-4">Source</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {inquiries.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-zinc-400">
                    No inquiries found yet.
                  </td>
                </tr>
              ) : (
                inquiries.map((item, idx) => (
                  <tr key={item._id} className="hover:bg-zinc-50/70">
                    <td className="py-3 px-4 font-mono text-zinc-400">{idx + 1}</td>
                    <td className="py-3 px-4 font-semibold text-zinc-900">{item.name}</td>
                    <td className="py-3 px-4 text-zinc-600">{item.email}</td>
                    <td className="py-3 px-4 text-zinc-600">{item.phone || "-"}</td>
                    <td className="py-3 px-4 text-zinc-600 max-w-[240px] truncate" title={item.message}>
                      {item.message}
                    </td>
                    <td className="py-3 px-4 text-zinc-500">{item.source}</td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(item)}
                        title="Delete inquiry"
                        className="w-7 h-7 rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <DeleteConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Inquiry"
        itemName={deleteTarget ? `${deleteTarget.name} (${deleteTarget.email})` : undefined}
        description="Are you sure you want to delete this inquiry? This action cannot be undone."
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </DashboardShell>
  );
}
