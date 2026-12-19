"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Save, Loader2, CheckCircle2, Plus, Trash2, Pencil, X, Eye } from "lucide-react";
import DashboardShell, { CORPORATE_SECTIONS } from "@/components/dashboard/DashboardShell";
import DeleteConfirmModal from "@/components/dashboard/DeleteConfirmModal";

export default function DashboardCorporateSectionPage() {
  const params = useParams();
  const router = useRouter();
  const sectionSlug = String(params?.section || "banner");

  const sectionMeta =
    CORPORATE_SECTIONS.find((s) => s.slug === sectionSlug) || CORPORATE_SECTIONS[0];
  const sectionKey = sectionMeta.key;

  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState("");
  const [homeContent, setHomeContent] = useState<Record<string, { enabled?: boolean }>>({});
  const [corpContent, setCorpContent] = useState<Record<string, Record<string, unknown>>>({});
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");
  const [deleteIdx, setDeleteIdx] = useState<number | null>(null);
  const [corpInquiries, setCorpInquiries] = useState<
    {
      _id: string;
      contactName?: string;
      companyName?: string;
      email?: string;
      phone?: string;
      umbrellaModel?: string;
      quantity?: string;
      createdAt?: string;
    }[]
  >([]);
  const [deleteInquiryId, setDeleteInquiryId] = useState<string | null>(null);
  const [viewInquiry, setViewInquiry] = useState<Record<string, unknown> | null>(null);
  const [showInquirySettingsModal, setShowInquirySettingsModal] = useState(false);

  useEffect(() => {
    async function init() {
      try {
        const authRes = await fetch("/api/auth/me");
        if (!authRes.ok) {
          router.replace("/dashboard/login");
          return;
        }
        const authData = await authRes.json();
        setUserEmail(authData.user?.email || "admin@jyotiumbrella.com");

        const [hRes, cRes, ciRes] = await Promise.all([
          fetch("/api/home-content"),
          fetch("/api/corporate-content", { cache: "no-store" }),
          fetch("/api/corporate-inquiries", { cache: "no-store" }),
        ]);
        if (hRes.ok) setHomeContent(await hRes.json());
        if (cRes.ok) setCorpContent(await cRes.json());
        if (ciRes.ok) setCorpInquiries(await ciRes.json());
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [router]);

  const sec = corpContent[sectionKey] || {};

  const updateField = (field: string, value: unknown) => {
    setCorpContent((prev) => ({
      ...prev,
      [sectionKey]: {
        ...(prev[sectionKey] || {}),
        [field]: value,
      },
    }));
  };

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
    setSaving(true);
    setSavedMsg("");
    try {
      const res = await fetch("/api/corporate-content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(corpContent),
      });
      if (res.ok) {
        setSavedMsg("Saved successfully!");
        setTimeout(() => setSavedMsg(""), 3000);
      }
    } finally {
      setSaving(false);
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
    <DashboardShell userEmail={userEmail} content={homeContent}>
      {sectionKey !== "inquiryForm" && (
      <div className="bg-white rounded-2xl border border-zinc-200/80 shadow-sm p-6 space-y-5 max-w-4xl">
        <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
          <div>
            <h2 className="text-base font-bold text-zinc-900">{sectionMeta.label}</h2>
            <p className="text-xs text-zinc-500">
              Manage the {sectionMeta.label.toLowerCase()} content for the Corporate Solutions page.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-700 cursor-pointer">
            <input
              type="checkbox"
              checked={sec.enabled !== false}
              onChange={(e) => updateField("enabled", e.target.checked)}
              className="rounded border-zinc-300 text-[#ed2690] focus:ring-[#ed2690]"
            />
            Visible on Website
          </label>
        </div>

        {"badge" in sec && (
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
              Badge / Eyebrow
            </label>
            <input
              type="text"
              value={String(sec.badge || "")}
              onChange={(e) => updateField("badge", e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 text-sm"
            />
          </div>
        )}

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
            Title
          </label>
          <input
            type="text"
            value={String(sec.title || "")}
            onChange={(e) => updateField("title", e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 text-sm font-semibold"
          />
        </div>

        {"subtitle" in sec && (
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
              Subtitle
            </label>
            <textarea
              rows={2}
              value={String(sec.subtitle || "")}
              onChange={(e) => updateField("subtitle", e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 text-sm resize-y"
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
              className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 text-sm resize-y"
            />
          </div>
        )}

        {sectionKey === "inquiryForm" && (
          <div className="space-y-4 pt-2 border-t border-zinc-100">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                  Phone Label
                </label>
                <input
                  type="text"
                  value={String(sec.phoneLabel || "")}
                  onChange={(e) => updateField("phoneLabel", e.target.value)}
                  className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                  Phone Number
                </label>
                <input
                  type="text"
                  value={String(sec.phoneValue || "")}
                  onChange={(e) => updateField("phoneValue", e.target.value)}
                  className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                  Email Label
                </label>
                <input
                  type="text"
                  value={String(sec.emailLabel || "")}
                  onChange={(e) => updateField("emailLabel", e.target.value)}
                  className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                  Email Address
                </label>
                <input
                  type="text"
                  value={String(sec.emailValue || "")}
                  onChange={(e) => updateField("emailValue", e.target.value)}
                  className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs"
                />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                Guarantee Note
              </label>
              <textarea
                rows={2}
                value={String(sec.guaranteeText || "")}
                onChange={(e) => updateField("guaranteeText", e.target.value)}
                className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs resize-y"
              />
            </div>
          </div>
        )}

        {sectionKey === "banner" && (
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
              Banner Background Image
            </label>
            <input
              type="file"
              accept=".png,.jpg,.jpeg,.webp"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) uploadImage(f, (url) => updateField("backgroundImage", url));
              }}
              className="text-xs text-zinc-600 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-pink-50 file:text-[#ed2690] cursor-pointer"
            />
            {Boolean(sec.backgroundImage) && (
              <div className="mt-3 w-48 h-28 rounded-xl overflow-hidden border border-zinc-200 bg-zinc-100">
                <img
                  src={String(sec.backgroundImage)}
                  alt="Banner preview"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                  Image Title
                </label>
                <input
                  type="text"
                  value={String(sec.imageTitle || "")}
                  onChange={(e) => updateField("imageTitle", e.target.value)}
                  className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                  Image Alt Text
                </label>
                <input
                  type="text"
                  value={String(sec.imageAlt || "")}
                  onChange={(e) => updateField("imageAlt", e.target.value)}
                  className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs"
                />
              </div>
            </div>
          </div>
        )}

        {Array.isArray(sec.items) && (
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                {sectionKey === "faqs"
                  ? "FAQs"
                  : sectionKey === "testimonials"
                  ? "Testimonials"
                  : "Portfolio Images"}{" "}
                ({(sec.items as Record<string, string>[]).length})
              </label>
              <button
                type="button"
                onClick={() =>
                  updateField("items", [
                    ...(sec.items as Record<string, string>[]),
                    sectionKey === "faqs"
                      ? { q: "New Question?", a: "Answer" }
                      : sectionKey === "testimonials"
                      ? {
                          name: "Client Name",
                          role: "Role",
                          company: "Company",
                          location: "City",
                          volume: "1,000 Units Delivered",
                          rating: "5",
                          review: "Review text...",
                        }
                      : { src: "", alt: "New Portfolio Umbrella" },
                  ])
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-[#ed2690] text-white text-[11px] font-bold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />{" "}
                {sectionKey === "faqs"
                  ? "Add FAQ"
                  : sectionKey === "testimonials"
                  ? "Add Testimonial"
                  : "Add Image"}
              </button>
            </div>
            <div className={`grid grid-cols-1 ${sectionKey === "faqs" ? "" : "sm:grid-cols-2"} gap-3`}>
              {(sec.items as Record<string, string>[]).map((item, idx) => (
                <div key={idx} className="p-3 rounded-xl border border-zinc-200 bg-zinc-50/50 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-zinc-700">#{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => setDeleteIdx(idx)}
                      className="text-red-500 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {sectionKey === "faqs" ? (
                    <>
                      <input
                        type="text"
                        value={item.q || ""}
                        onChange={(e) => {
                          const next = [...(sec.items as Record<string, string>[])];
                          next[idx] = { ...next[idx], q: e.target.value };
                          updateField("items", next);
                        }}
                        placeholder="Question"
                        className="w-full px-2.5 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs font-semibold"
                      />
                      <textarea
                        rows={2}
                        value={item.a || ""}
                        onChange={(e) => {
                          const next = [...(sec.items as Record<string, string>[])];
                          next[idx] = { ...next[idx], a: e.target.value };
                          updateField("items", next);
                        }}
                        placeholder="Answer"
                        className="w-full px-2.5 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs resize-y"
                      />
                    </>
                  ) : sectionKey === "testimonials" ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={item.name || ""}
                        onChange={(e) => {
                          const next = [...(sec.items as Record<string, string>[])];
                          next[idx] = { ...next[idx], name: e.target.value };
                          updateField("items", next);
                        }}
                        placeholder="Client Name"
                        className="w-full px-2.5 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs font-semibold"
                      />
                      <input
                        type="text"
                        value={item.role || ""}
                        onChange={(e) => {
                          const next = [...(sec.items as Record<string, string>[])];
                          next[idx] = { ...next[idx], role: e.target.value };
                          updateField("items", next);
                        }}
                        placeholder="Role"
                        className="w-full px-2.5 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs"
                      />
                      <input
                        type="text"
                        value={item.company || ""}
                        onChange={(e) => {
                          const next = [...(sec.items as Record<string, string>[])];
                          next[idx] = { ...next[idx], company: e.target.value };
                          updateField("items", next);
                        }}
                        placeholder="Company"
                        className="w-full px-2.5 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs"
                      />
                      <input
                        type="text"
                        value={item.location || ""}
                        onChange={(e) => {
                          const next = [...(sec.items as Record<string, string>[])];
                          next[idx] = { ...next[idx], location: e.target.value };
                          updateField("items", next);
                        }}
                        placeholder="Location"
                        className="w-full px-2.5 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs"
                      />
                      <input
                        type="text"
                        value={item.volume || ""}
                        onChange={(e) => {
                          const next = [...(sec.items as Record<string, string>[])];
                          next[idx] = { ...next[idx], volume: e.target.value };
                          updateField("items", next);
                        }}
                        placeholder="Volume (e.g. 3,500 Units Delivered)"
                        className="w-full px-2.5 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs"
                      />
                      <input
                        type="number"
                        min={1}
                        max={5}
                        value={item.rating || "5"}
                        onChange={(e) => {
                          const next = [...(sec.items as Record<string, string>[])];
                          next[idx] = { ...next[idx], rating: e.target.value };
                          updateField("items", next);
                        }}
                        placeholder="Rating (1-5)"
                        className="w-full px-2.5 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs"
                      />
                      <textarea
                        rows={2}
                        value={item.review || ""}
                        onChange={(e) => {
                          const next = [...(sec.items as Record<string, string>[])];
                          next[idx] = { ...next[idx], review: e.target.value };
                          updateField("items", next);
                        }}
                        placeholder="Review"
                        className="sm:col-span-2 w-full px-2.5 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs resize-y"
                      />
                    </div>
                  ) : (
                    <>
                      <input
                        type="file"
                        accept=".png,.jpg,.jpeg,.webp,.avif"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) {
                            uploadImage(f, (url) => {
                              const next = [...(sec.items as Record<string, string>[])];
                              next[idx] = { ...next[idx], src: url };
                              updateField("items", next);
                            });
                          }
                        }}
                        className="text-[11px] text-zinc-600 file:mr-2 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-[11px] file:font-bold file:bg-pink-50 file:text-[#ed2690] cursor-pointer"
                      />
                      {Boolean(item.src) && (
                        <div className="w-32 h-20 rounded-lg overflow-hidden border border-zinc-200 bg-zinc-100">
                          <img src={item.src} alt={item.alt || "Preview"} className="w-full h-full object-cover" />
                        </div>
                      )}
                      <input
                        type="text"
                        value={item.alt || ""}
                        onChange={(e) => {
                          const next = [...(sec.items as Record<string, string>[])];
                          next[idx] = { ...next[idx], alt: e.target.value };
                          updateField("items", next);
                        }}
                        placeholder="Alt text / Title"
                        className="w-full px-2.5 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs"
                      />
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-zinc-100 flex items-center justify-end gap-3">
          {savedMsg && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
              <CheckCircle2 className="w-4 h-4" />
              {savedMsg}
            </span>
          )}
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#ed2690] hover:bg-[#d41e7f] text-white text-xs font-bold shadow-sm cursor-pointer disabled:opacity-60"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Changes
          </button>
        </div>
      </div>
      )}

      {sectionKey === "inquiryForm" && (
        <div className="bg-white rounded-2xl border border-zinc-200/80 shadow-sm p-6 max-w-5xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 pb-4 mb-4">
            <div>
              <h3 className="text-base font-bold text-zinc-900">
                Corporate Inquiry Requests ({corpInquiries.length})
              </h3>
              <p className="text-xs text-zinc-500">
                Submissions from the Corporate Solutions custom quote form.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowInquirySettingsModal(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-[#ed2690] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
              Manage Contact Info
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-zinc-200 text-[10px] uppercase tracking-wider text-zinc-500">
                  <th className="py-2.5 px-3">Contact</th>
                  <th className="py-2.5 px-3">Company</th>
                  <th className="py-2.5 px-3">Model / Qty</th>
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {corpInquiries.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-zinc-400">
                      No corporate inquiries yet.
                    </td>
                  </tr>
                ) : (
                  corpInquiries.map((inq) => (
                    <tr key={inq._id} className="border-b border-zinc-100 hover:bg-zinc-50/70">
                      <td className="py-2.5 px-3">
                        <div className="font-semibold text-zinc-900">{inq.contactName || "-"}</div>
                        <div className="text-[11px] text-zinc-500">{inq.email} • {inq.phone}</div>
                      </td>
                      <td className="py-2.5 px-3 text-zinc-700">{inq.companyName || "-"}</td>
                      <td className="py-2.5 px-3 text-zinc-700">
                        <div>{inq.umbrellaModel || "-"}</div>
                        <div className="text-[11px] text-zinc-500">{inq.quantity || "-"}</div>
                      </td>
                      <td className="py-2.5 px-3 text-zinc-500">
                        {inq.createdAt ? new Date(inq.createdAt).toLocaleDateString() : "-"}
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setViewInquiry(inq as Record<string, unknown>)}
                            title="View full inquiry details"
                            className="w-7 h-7 rounded-lg bg-pink-50 text-[#ed2690] hover:bg-[#ed2690] hover:text-white inline-flex items-center justify-center cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteInquiryId(inq._id)}
                            title="Delete inquiry"
                            className="w-7 h-7 rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white inline-flex items-center justify-center cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {viewInquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 backdrop-blur-sm p-4">
          <div
            data-lenis-prevent
            className="w-full max-w-3xl max-h-[85vh] flex flex-col rounded-2xl bg-white border border-zinc-200 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-zinc-100 shrink-0 bg-gradient-to-r from-pink-50/70 to-white">
              <div>
                <h3 className="text-sm font-bold text-zinc-900">Corporate Inquiry Details</h3>
                <p className="text-[11px] text-zinc-500">
                  {String(viewInquiry.companyName || viewInquiry.contactName || "")}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewInquiry(null)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 overflow-y-auto flex-1 grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
              {[
                ["Full Name", viewInquiry.contactName || viewInquiry.fullName],
                ["Company", viewInquiry.companyName],
                ["Email", viewInquiry.email],
                ["Phone / WhatsApp", viewInquiry.phone],
                ["Size / Model", viewInquiry.umbrellaModel],
                ["Quantity", viewInquiry.quantity],
                ["Fabric", viewInquiry.fabric || viewInquiry.pantoneColor],
                ["Frame", viewInquiry.frame],
                ["Personalisation", viewInquiry.personalisation],
                ["Logo on Handle", viewInquiry.logoOnHandle],
                ["Type of Handle", viewInquiry.handlePreference],
                ["Logo Size on Fabric", viewInquiry.logoSize || viewInquiry.logoPanels],
                ["Colors in Logo Printing", viewInquiry.logoColors],
                ["Artwork Assistance", viewInquiry.needArtworkAssistance ? "Yes" : "No"],
              ].map(([label, val]) => (
                <div key={String(label)} className="px-2.5 py-2 rounded-lg bg-zinc-50/80 border border-zinc-200/70">
                  <div className="text-[9px] font-bold uppercase tracking-wider text-zinc-400 mb-0.5">
                    {String(label)}
                  </div>
                  <div className="font-semibold text-zinc-800 break-words leading-snug">
                    {val ? String(val) : "—"}
                  </div>
                </div>
              ))}
              <div className="sm:col-span-3 px-2.5 py-2 rounded-lg bg-zinc-50/80 border border-zinc-200/70">
                <div className="text-[9px] font-bold uppercase tracking-wider text-zinc-400 mb-0.5">
                  Other Requirements
                </div>
                <div className="text-zinc-800 whitespace-pre-wrap leading-snug">
                  {viewInquiry.specialRequirements ? String(viewInquiry.specialRequirements) : "—"}
                </div>
              </div>
            </div>
            <div className="px-5 py-3 bg-zinc-50/70 border-t border-zinc-100 flex justify-end shrink-0">
              <button
                type="button"
                onClick={() => setViewInquiry(null)}
                className="px-4 py-1.5 rounded-xl text-xs font-semibold text-zinc-700 bg-white border border-zinc-200 hover:bg-zinc-100 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {showInquirySettingsModal && sectionKey === "inquiryForm" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 backdrop-blur-sm p-4">
          <div
            data-lenis-prevent
            className="w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl bg-white text-zinc-900 border border-zinc-200 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-100 shrink-0">
              <div>
                <h3 className="text-sm font-bold text-zinc-900">Manage Contact Info</h3>
                <p className="text-[11px] text-zinc-500">Update the Corporate Solutions inquiry section text & touchpoints.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowInquirySettingsModal(false)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-3 overflow-y-auto flex-1">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={sec.enabled !== false}
                  onChange={(e) => updateField("enabled", e.target.checked)}
                  className="rounded border-zinc-300 text-[#ed2690] focus:ring-[#ed2690]"
                />
                Visible on Website
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Badge / Eyebrow</label>
                  <input type="text" value={String(sec.badge || "")} onChange={(e) => updateField("badge", e.target.value)} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Title</label>
                  <input type="text" value={String(sec.title || "")} onChange={(e) => updateField("title", e.target.value)} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs font-semibold" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Subtitle</label>
                <textarea rows={2} value={String(sec.subtitle || "")} onChange={(e) => updateField("subtitle", e.target.value)} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs resize-y" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Phone Label</label>
                  <input type="text" value={String(sec.phoneLabel || "")} onChange={(e) => updateField("phoneLabel", e.target.value)} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Phone Number</label>
                  <input type="text" value={String(sec.phoneValue || "")} onChange={(e) => updateField("phoneValue", e.target.value)} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Email Label</label>
                  <input type="text" value={String(sec.emailLabel || "")} onChange={(e) => updateField("emailLabel", e.target.value)} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Email Address</label>
                  <input type="text" value={String(sec.emailValue || "")} onChange={(e) => updateField("emailValue", e.target.value)} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Guarantee Note</label>
                <textarea rows={2} value={String(sec.guaranteeText || "")} onChange={(e) => updateField("guaranteeText", e.target.value)} className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 text-xs resize-y" />
              </div>
            </div>

            <div className="px-5 py-3 bg-zinc-50/70 border-t border-zinc-100 flex items-center justify-end gap-2.5 shrink-0">
              {savedMsg && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                  <CheckCircle2 className="w-4 h-4" />
                  {savedMsg}
                </span>
              )}
              <button
                type="button"
                onClick={() => setShowInquirySettingsModal(false)}
                className="px-4 py-1.5 rounded-xl text-xs font-semibold text-zinc-700 bg-white border border-zinc-200 hover:bg-zinc-100 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-[#ed2690] hover:bg-[#d41e7f] text-white text-xs font-bold shadow-sm cursor-pointer disabled:opacity-60"
              >
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      <DeleteConfirmModal
        open={Boolean(deleteInquiryId)}
        title="Delete Corporate Inquiry"
        description="Are you sure you want to delete this corporate inquiry? This action cannot be undone."
        onConfirm={async () => {
          if (!deleteInquiryId) return;
          const res = await fetch(`/api/corporate-inquiries?id=${encodeURIComponent(deleteInquiryId)}`, {
            method: "DELETE",
          });
          if (res.ok) {
            setCorpInquiries((prev) => prev.filter((x) => x._id !== deleteInquiryId));
          }
          setDeleteInquiryId(null);
        }}
        onCancel={() => setDeleteInquiryId(null)}
      />

      <DeleteConfirmModal
        open={deleteIdx !== null}
        title="Delete Portfolio Item"
        itemName={deleteIdx !== null ? `Item #${deleteIdx + 1}` : undefined}
        description="Are you sure you want to delete this portfolio item? This action cannot be undone."
        onConfirm={() => {
          if (deleteIdx !== null && Array.isArray(sec.items)) {
            const next = [...(sec.items as Record<string, string>[])];
            next.splice(deleteIdx, 1);
            updateField("items", next);
            setDeleteIdx(null);
          }
        }}
        onCancel={() => setDeleteIdx(null)}
      />
    </DashboardShell>
  );
}
