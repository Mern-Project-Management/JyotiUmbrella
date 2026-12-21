"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Eye, Trash2, Mail, Settings2, Save, Loader2, X } from "lucide-react";
import DashboardShell from "@/components/dashboard/DashboardShell";
import AdvancedDataTable from "@/components/dashboard/AdvancedDataTable";
import DeleteConfirmModal from "@/components/dashboard/DeleteConfirmModal";
import { useToast } from "@/components/dashboard/ToastProvider";

interface ContactInquiryRow {
  _id: string;
  name: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  sourcePath?: string;
  status?: string;
  createdAt?: string;
}

export default function AdminContactUsPage() {
  const router = useRouter();
  const toast = useToast();
  const [userEmail, setUserEmail] = useState("");
  const [homeContent, setHomeContent] = useState<Record<string, { enabled?: boolean }>>({});
  const [inquiries, setInquiries] = useState<ContactInquiryRow[]>([]);
  const [viewing, setViewing] = useState<ContactInquiryRow | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ContactInquiryRow | null>(null);
  const [showPageModal, setShowPageModal] = useState(false);
  const [savingPage, setSavingPage] = useState(false);
  const [pageInfo, setPageInfo] = useState({
    bannerTitle: "",
    bannerSubtitle: "",
    bannerDescription: "",
    bannerImage: "",
    sectionBadge: "",
    sectionTitle: "",
    sectionHighlight: "",
    sectionDescription: "",
    phonePrimary: "",
    phoneSecondary: "",
    phoneHours: "",
    emailPrimary: "",
    emailSecondary: "",
    emailNote: "",
    addressLabel: "",
    addressTitle: "",
    addressLines: "",
    trustBadges: "",
    formBadge: "",
    formTitle: "",
    formDescription: "",
  });

  const loadData = useCallback(async () => {
    const [authRes, hcRes, inqRes, pageRes] = await Promise.all([
      fetch("/api/auth/me"),
      fetch("/api/home-content"),
      fetch("/api/contact-inquiries"),
      fetch("/api/contact-page"),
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
    if (pageRes.ok) {
      const pJson = await pageRes.json();
      if (pJson.data) setPageInfo((prev) => ({ ...prev, ...pJson.data }));
    }
  }, [router]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function handleStatusChange(id: string, status: string) {
    const res = await fetch("/api/contact-inquiries", {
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
    const res = await fetch(`/api/contact-inquiries?id=${encodeURIComponent(deleteTarget._id)}`, {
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

  async function handleSavePageInfo(e: React.FormEvent) {
    e.preventDefault();
    setSavingPage(true);
    try {
      const res = await fetch("/api/contact-page", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pageInfo),
      });
      if (res.ok) {
        toast.success("Contact page info updated");
        setShowPageModal(false);
      } else {
        toast.error("Failed to update contact page info");
      }
    } finally {
      setSavingPage(false);
    }
  }

  const columns = [
    {
      key: "name",
      header: "Name",
      sortable: true,
      render: (row: ContactInquiryRow) => (
        <div>
          <div className="text-xs font-bold text-zinc-900">{row.name}</div>
          <div className="text-[11px] text-zinc-500">{row.email || row.phone || "—"}</div>
        </div>
      ),
    },
    {
      key: "subject",
      header: "Subject",
      render: (row: ContactInquiryRow) => <span className="text-xs text-zinc-700">{row.subject || "—"}</span>,
    },
    {
      key: "status",
      header: "Status",
      render: (row: ContactInquiryRow) => (
        <select
          value={row.status || "New"}
          onChange={(e) => handleStatusChange(row._id, e.target.value)}
          className="px-2 py-1 rounded-lg border border-zinc-200 text-xs font-semibold bg-white"
        >
          <option value="New">New</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
          <option value="Closed">Closed</option>
        </select>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      align: "right" as const,
      render: (row: ContactInquiryRow) => (
        <div className="inline-flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewing(row)}
            className="p-1.5 rounded-lg border border-zinc-200 text-zinc-600 hover:text-[#ed2690] cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(row)}
            className="p-1.5 rounded-lg border border-zinc-200 text-zinc-600 hover:text-red-600 cursor-pointer"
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
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-[#ed2690]" />
            <h2 className="text-sm font-bold text-zinc-900">Contact Us Inquiries ({inquiries.length})</h2>
          </div>
          <button
            type="button"
            onClick={() => setShowPageModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-900 text-white text-xs font-bold cursor-pointer hover:bg-[#ed2690] transition-colors"
          >
            <Settings2 className="w-3.5 h-3.5" />
            Manage Contact Page Info
          </button>
        </div>

        <AdvancedDataTable
          data={inquiries}
          columns={columns}
          searchPlaceholder="Search by name, email, or subject..."
          searchFilter={(r, q) =>
            `${r.name} ${r.email || ""} ${r.phone || ""} ${r.subject || ""}`
              .toLowerCase()
              .includes(q.toLowerCase())
          }
        />
      </div>

      {viewing && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4" onClick={() => setViewing(null)}>
          <div className="bg-white rounded-2xl border border-zinc-200 shadow-2xl w-full max-w-lg p-6 space-y-3" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-base font-bold text-zinc-900">Contact Inquiry Details</h3>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div><span className="text-zinc-500 block">Name</span><strong>{viewing.name}</strong></div>
              <div><span className="text-zinc-500 block">Phone</span><strong>{viewing.phone || "—"}</strong></div>
              <div><span className="text-zinc-500 block">Email</span><strong>{viewing.email || "—"}</strong></div>
              <div><span className="text-zinc-500 block">Subject</span><strong>{viewing.subject || "—"}</strong></div>
              <div className="col-span-2"><span className="text-zinc-500 block">Message</span><p className="mt-1 text-zinc-700 whitespace-pre-line">{viewing.message || "—"}</p></div>
            </div>
            <div className="pt-3 flex justify-end">
              <button type="button" onClick={() => setViewing(null)} className="px-4 py-1.5 rounded-xl bg-zinc-900 text-white text-xs font-bold cursor-pointer">Close</button>
            </div>
          </div>
        </div>
      )}

      {showPageModal && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4" onClick={() => setShowPageModal(false)}>
          <form onSubmit={handleSavePageInfo} className="bg-white rounded-2xl border border-zinc-200 shadow-2xl w-full max-w-2xl max-h-[88vh] flex flex-col overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="px-5 py-3.5 border-b border-zinc-100 flex items-center justify-between">
              <h3 className="text-sm font-bold text-zinc-900">Manage Contact Us Page Info</h3>
              <button type="button" onClick={() => setShowPageModal(false)} className="p-1 text-zinc-400 hover:text-zinc-700 cursor-pointer"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-5 overflow-y-auto space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div><label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Banner Title</label><input type="text" value={pageInfo.bannerTitle} onChange={(e) => setPageInfo({ ...pageInfo, bannerTitle: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200" /></div>
                <div><label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Banner Subtitle</label><input type="text" value={pageInfo.bannerSubtitle} onChange={(e) => setPageInfo({ ...pageInfo, bannerSubtitle: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200" /></div>
                <div className="sm:col-span-2"><label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Banner Description</label><textarea rows={2} value={pageInfo.bannerDescription} onChange={(e) => setPageInfo({ ...pageInfo, bannerDescription: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200" /></div>
                <div><label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Primary Phone</label><input type="text" value={pageInfo.phonePrimary} onChange={(e) => setPageInfo({ ...pageInfo, phonePrimary: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200" /></div>
                <div><label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Secondary Phone</label><input type="text" value={pageInfo.phoneSecondary} onChange={(e) => setPageInfo({ ...pageInfo, phoneSecondary: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200" /></div>
                <div><label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Primary Email</label><input type="text" value={pageInfo.emailPrimary} onChange={(e) => setPageInfo({ ...pageInfo, emailPrimary: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200" /></div>
                <div><label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Secondary Email</label><input type="text" value={pageInfo.emailSecondary} onChange={(e) => setPageInfo({ ...pageInfo, emailSecondary: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200" /></div>
                <div><label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Phone Hours</label><input type="text" value={pageInfo.phoneHours} onChange={(e) => setPageInfo({ ...pageInfo, phoneHours: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200" /></div>
                <div><label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Email Note</label><input type="text" value={pageInfo.emailNote} onChange={(e) => setPageInfo({ ...pageInfo, emailNote: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200" /></div>
                <div><label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Section Badge</label><input type="text" value={pageInfo.sectionBadge} onChange={(e) => setPageInfo({ ...pageInfo, sectionBadge: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200" /></div>
                <div><label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Section Title</label><input type="text" value={pageInfo.sectionTitle} onChange={(e) => setPageInfo({ ...pageInfo, sectionTitle: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200" /></div>
                <div><label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Section Highlight</label><input type="text" value={pageInfo.sectionHighlight} onChange={(e) => setPageInfo({ ...pageInfo, sectionHighlight: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200" /></div>
                <div><label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Address Label</label><input type="text" value={pageInfo.addressLabel} onChange={(e) => setPageInfo({ ...pageInfo, addressLabel: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200" /></div>
                <div className="sm:col-span-2"><label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Section Description</label><textarea rows={2} value={pageInfo.sectionDescription} onChange={(e) => setPageInfo({ ...pageInfo, sectionDescription: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200" /></div>
                <div><label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Address Title</label><input type="text" value={pageInfo.addressTitle} onChange={(e) => setPageInfo({ ...pageInfo, addressTitle: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200" /></div>
                <div><label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Trust Badges (comma-separated)</label><input type="text" value={pageInfo.trustBadges} onChange={(e) => setPageInfo({ ...pageInfo, trustBadges: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200" /></div>
                <div className="sm:col-span-2"><label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Address Lines</label><input type="text" value={pageInfo.addressLines} onChange={(e) => setPageInfo({ ...pageInfo, addressLines: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200" /></div>
                <div><label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Form Badge</label><input type="text" value={pageInfo.formBadge} onChange={(e) => setPageInfo({ ...pageInfo, formBadge: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200" /></div>
                <div><label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Form Title</label><input type="text" value={pageInfo.formTitle} onChange={(e) => setPageInfo({ ...pageInfo, formTitle: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200" /></div>
                <div className="sm:col-span-2"><label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">Form Description</label><input type="text" value={pageInfo.formDescription} onChange={(e) => setPageInfo({ ...pageInfo, formDescription: e.target.value })} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200" /></div>
              </div>
            </div>
            <div className="px-5 py-3 bg-zinc-50 border-t border-zinc-100 flex justify-end gap-2">
              <button type="button" onClick={() => setShowPageModal(false)} className="px-4 py-1.5 rounded-xl border border-zinc-200 text-xs font-semibold cursor-pointer">Cancel</button>
              <button type="submit" disabled={savingPage} className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#ed2690] text-white text-xs font-bold cursor-pointer disabled:opacity-60">
                {savingPage ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />} Save
              </button>
            </div>
          </form>
        </div>
      )}

      <DeleteConfirmModal open={Boolean(deleteTarget)} title="Delete Inquiry" itemName={deleteTarget?.name} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </DashboardShell>
  );
}
