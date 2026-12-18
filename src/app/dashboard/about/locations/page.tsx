"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Pencil, Trash2, X, Save, MapPin } from "lucide-react";
import DashboardShell from "@/components/dashboard/DashboardShell";
import DeleteConfirmModal from "@/components/dashboard/DeleteConfirmModal";
import { INDIA_MAP_PATHS } from "@/data/indiaMapPaths";

interface LocationItem {
  id: string;
  name: string;
  address: string;
  type: string;
  x: number;
  y: number;
}

export default function DashboardLocationsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState("");
  const [homeContent, setHomeContent] = useState<Record<string, { enabled?: boolean }>>({});
  const [locations, setLocations] = useState<LocationItem[]>([]);
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  const [deleteIdx, setDeleteIdx] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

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

        const [hRes, lRes] = await Promise.all([
          fetch("/api/home-content"),
          fetch("/api/locations", { cache: "no-store" }),
        ]);
        if (hRes.ok) setHomeContent(await hRes.json());
        if (lRes.ok) setLocations(await lRes.json());
      } catch {
        router.replace("/login");
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [router]);

  const saveAll = async (nextList: LocationItem[]) => {
    setSaving(true);
    try {
      await fetch("/api/locations", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextList),
      });
    } finally {
      setSaving(false);
    }
  };

  const addLocation = () => {
    const next = [
      ...locations,
      {
        id: `loc-${Date.now()}`,
        name: "New Depot",
        address: "Address",
        type: "REGIONAL DEPOT",
        x: 350,
        y: 450,
      },
    ];
    setLocations(next);
    setEditingIdx(next.length - 1);
  };

  const removeLocation = async (idx: number) => {
    const next = [...locations];
    next.splice(idx, 1);
    setLocations(next);
    if (editingIdx === idx) setEditingIdx(null);
    await saveAll(next);
  };

  const updateField = (idx: number, field: keyof LocationItem, value: string | number) => {
    const next = [...locations];
    next[idx] = { ...next[idx], [field]: value };
    setLocations(next);
  };

  const handleMapClick = (idx: number, e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 1000);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 1000);
    const next = [...locations];
    next[idx] = { ...next[idx], x, y };
    setLocations(next);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center">
        <Loader2 className="w-7 h-7 animate-spin text-[#ed2690]" />
      </div>
    );
  }

  return (
    <DashboardShell userEmail={userEmail} content={homeContent}>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-zinc-900 tracking-tight flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#ed2690]" />
            India Map Locations ({locations.length})
          </h1>
          <p className="text-[11px] text-zinc-500 mt-0.5">
            Manage depot &amp; office pins on the interactive India map.
          </p>
        </div>
        <button
          type="button"
          onClick={addLocation}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-[#ed2690] text-white text-xs font-bold transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Location
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-zinc-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-zinc-100/80 border-b border-zinc-200 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                <th className="py-3 px-4">#</th>
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">X / Y</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {locations.map((loc, idx) => (
                <tr key={loc.id} className="hover:bg-zinc-50/70">
                  <td className="py-3 px-4 font-mono text-zinc-400">{idx + 1}</td>
                  <td className="py-3 px-4 font-semibold text-zinc-900">{loc.name}</td>
                  <td className="py-3 px-4 text-zinc-600">{loc.type}</td>
                  <td className="py-3 px-4 font-mono text-[11px] text-zinc-500">
                    {loc.x}, {loc.y}
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setEditingIdx(idx)}
                        className="w-7 h-7 rounded-lg bg-pink-50 text-[#ed2690] hover:bg-[#ed2690] hover:text-white inline-flex items-center justify-center cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteIdx(idx)}
                        className="w-7 h-7 rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white inline-flex items-center justify-center cursor-pointer"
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
      </div>

      {editingIdx !== null && locations[editingIdx] && (() => {
        const idx = editingIdx;
        const loc = locations[idx];
        return (
          <div
            data-lenis-prevent="true"
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setEditingIdx(null)}
          >
            <div
              data-lenis-prevent="true"
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-2 border-b border-zinc-100">
                <span className="text-xs font-black text-zinc-900">
                  Editing Location: {loc.name}
                </span>
                <button
                  type="button"
                  onClick={() => setEditingIdx(null)}
                  className="w-7 h-7 rounded-lg bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-600 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">
                    Office / Depot Name
                  </label>
                  <input
                    type="text"
                    value={loc.name}
                    onChange={(e) => updateField(idx, "name", e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-zinc-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">
                    Type
                  </label>
                  <input
                    type="text"
                    value={loc.type}
                    onChange={(e) => updateField(idx, "type", e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-zinc-200 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-bold uppercase text-zinc-500 mb-1">
                    Address
                  </label>
                  <input
                    type="text"
                    value={loc.address}
                    onChange={(e) => updateField(idx, "address", e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-zinc-200 text-xs"
                  />
                </div>
              </div>

              {/* Interactive India Map Pin Picker */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[10px] font-bold uppercase text-zinc-500">
                    Click on India Map to Set Pin (X: {loc.x}, Y: {loc.y})
                  </label>
                </div>
                <div className="w-full max-w-[340px] mx-auto rounded-xl border border-zinc-200 bg-zinc-50 p-2">
                  <svg
                    viewBox="0 0 1000 1000"
                    onClick={(e) => handleMapClick(idx, e)}
                    className="w-full h-auto cursor-crosshair"
                  >
                    {Object.entries(INDIA_MAP_PATHS).map(([id, d]) => (
                      <path
                        key={id}
                        d={d}
                        fill="#e2e8f0"
                        stroke="#94a3b8"
                        strokeWidth="1"
                      />
                    ))}
                    <circle cx={loc.x} cy={loc.y} r="14" fill="#ed2690" opacity="0.25" />
                    <circle cx={loc.x} cy={loc.y} r="7" fill="#ed2690" stroke="#ffffff" strokeWidth="2" />
                  </svg>
                </div>
              </div>

              <div className="pt-3 border-t border-zinc-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingIdx(null)}
                  className="px-4 py-2 rounded-xl border border-zinc-200 text-xs font-bold text-zinc-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await saveAll(locations);
                    setEditingIdx(null);
                  }}
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-[#ed2690] to-[#d41c7d] text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
                >
                  {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                  Save
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      <DeleteConfirmModal
        open={deleteIdx !== null}
        title="Delete Location"
        itemName={deleteIdx !== null ? locations[deleteIdx]?.name : undefined}
        description="Are you sure you want to delete this map location? This action cannot be undone."
        onConfirm={() => {
          if (deleteIdx !== null) {
            removeLocation(deleteIdx);
            setDeleteIdx(null);
          }
        }}
        onCancel={() => setDeleteIdx(null)}
      />
    </DashboardShell>
  );
}
