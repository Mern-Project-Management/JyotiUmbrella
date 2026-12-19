"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Trash2 } from "lucide-react";
import DashboardShell from "@/components/dashboard/DashboardShell";
import DeleteConfirmModal from "@/components/dashboard/DeleteConfirmModal";
import AdvancedDataTable from "@/components/dashboard/AdvancedDataTable";
import { useToast } from "@/components/dashboard/ToastProvider";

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
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState("");
  const [content, setContent] = useState<Record<string, { enabled?: boolean }>>({});
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [deleteTarget, setDeleteTarget] = useState<InquiryItem | null>(null);
  const [deleting, setDeleting] = useState(false);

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
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [router]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/inquiries?id=${encodeURIComponent(deleteTarget._id)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setInquiries((prev) => prev.filter((item) => item._id !== deleteTarget._id));
        toast.success("Inquiry deleted successfully.");
        setDeleteTarget(null);
      } else {
        toast.error("Failed to delete inquiry.");
      }
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f5f2f8] dark:bg-zinc-950 flex items-center justify-center">
        <Loader2 className="w-7 h-7 animate-spin text-[#ed2690]" />
      </div>
    );
  }

  return (
    <DashboardShell userEmail={userEmail} content={content}>
      <AdvancedDataTable
        title={`General Inquiries (${inquiries.length})`}
        subtitle="Website contact and product inquiry submissions."
        data={inquiries}
        exportFilename="jyoti-inquiries"
        searchPlaceholder="Search name, email, phone..."
        searchFilter={(row, q) =>
          [row.name, row.email, row.phone, row.message, row.source]
            .filter(Boolean)
            .some((v) => v.toLowerCase().includes(q))
        }
        columns={[
          {
            key: "name",
            header: "Contact",
            exportValue: (r) => `${r.name} (${r.email} / ${r.phone})`,
            render: (r) => (
              <div>
                <div className="font-semibold text-zinc-900 dark:text-zinc-100">{r.name}</div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  {r.email} • {r.phone}
                </div>
              </div>
            ),
          },
          {
            key: "message",
            header: "Message",
            exportValue: (r) => r.message,
            render: (r) => (
              <div className="max-w-[260px] truncate text-zinc-600 dark:text-zinc-300" title={r.message}>
                {r.message}
              </div>
            ),
          },
          {
            key: "source",
            header: "Source",
            exportValue: (r) => r.source,
            render: (r) => (
              <span className="px-2 py-0.5 rounded-full bg-pink-50 dark:bg-pink-950/40 text-[#ed2690] text-[10px] font-semibold">
                {r.source || "Website"}
              </span>
            ),
          },
          {
            key: "date",
            header: "Date",
            exportValue: (r) => (r.createdAt ? new Date(r.createdAt).toLocaleDateString() : ""),
            render: (r) => (
              <span className="text-zinc-500 dark:text-zinc-400">
                {r.createdAt ? new Date(r.createdAt).toLocaleDateString() : "—"}
              </span>
            ),
          },
          {
            key: "action",
            header: "Action",
            align: "right",
            render: (r) => (
              <button
                type="button"
                onClick={() => setDeleteTarget(r)}
                title="Delete inquiry"
                className="w-7 h-7 rounded-lg bg-red-50 dark:bg-red-950/40 text-red-500 hover:bg-red-500 hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            ),
          },
        ]}
      />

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
