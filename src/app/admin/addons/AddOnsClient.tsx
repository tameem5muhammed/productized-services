"use client";
import { useState } from "react";
import { Button } from "@/components/atoms";
import { Trash2 } from "lucide-react";

interface AddOn {
  id: string;
  label: string;
  description: string | null;
  priceAmount: number;
  priceCurrency: string;
  packageId: string | null;
}

interface AddOnForm {
  label: string;
  description: string;
  priceAmount: number;
  priceCurrency: string;
}

const empty: AddOnForm = { label: "", description: "", priceAmount: 0, priceCurrency: "NGN" };
const inputClass = "w-full border border-border rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-1 focus:ring-primary";
const labelClass = "block text-xs font-medium text-muted-foreground mb-1";

export function AddOnsClient({ initial }: { initial: AddOn[] }) {
  const [addOns, setAddOns] = useState<AddOn[]>(initial);
  const [form, setForm]     = useState<AddOnForm>(empty);
  const [saving, setSaving] = useState(false);
  const [error, setError]   = useState("");

  function set(field: string, value: unknown) {
    setForm(prev => ({ ...prev, [field]: value }));
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    const res = await fetch("/api/admin/addons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (res.ok) {
      setAddOns(prev => [...prev, data.addOn]);
      setForm(empty);
    } else {
      setError(data.error ?? "Something went wrong");
    }
    setSaving(false);
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this add-on?")) return;
    const res = await fetch(`/api/admin/addons/${id}`, { method: "DELETE" });
    if (res.ok) setAddOns(prev => prev.filter(a => a.id !== id));
  }

  const fmt = (amount: number, currency: string) =>
    new Intl.NumberFormat(currency === "NGN" ? "en-NG" : "en-US", {
      style: "currency", currency, maximumFractionDigits: 0,
    }).format(amount);

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Add-ons</h1>

      {/* Existing add-ons */}
      <div className="rounded-xl border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 border-b">
            <tr>
              <th className="text-left px-4 py-3 font-medium">Label</th>
              <th className="text-left px-4 py-3 font-medium">Price</th>
              <th className="text-left px-4 py-3 font-medium">Scope</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {addOns.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-muted-foreground">
                  No add-ons yet
                </td>
              </tr>
            )}
            {addOns.map(a => (
              <tr key={a.id} className="hover:bg-muted/30">
                <td className="px-4 py-3 font-medium">
                  {a.label}
                  {a.description && (
                    <p className="text-xs text-muted-foreground font-normal">{a.description}</p>
                  )}
                </td>
                <td className="px-4 py-3">{fmt(a.priceAmount, a.priceCurrency)}</td>
                <td className="px-4 py-3 text-muted-foreground text-xs">
                  {a.packageId ? "Package-specific" : "Global"}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => handleDelete(a.id)}
                    className="text-red-500 hover:text-red-600 p-1 rounded hover:bg-red-500/10 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create new add-on */}
      <div className="rounded-xl border bg-card p-6 max-w-lg">
        <h2 className="font-semibold mb-4">New add-on</h2>
        {error && <p className="text-sm text-red-500 mb-3">{error}</p>}
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className={labelClass}>Label</label>
            <input className={inputClass} value={form.label}
              onChange={e => set("label", e.target.value)} required />
          </div>
          <div>
            <label className={labelClass}>Description (optional)</label>
            <input className={inputClass} value={form.description}
              onChange={e => set("description", e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Price</label>
              <input className={inputClass} type="number" value={form.priceAmount}
                onChange={e => set("priceAmount", Number(e.target.value))} required />
            </div>
            <div>
              <label className={labelClass}>Currency</label>
              <select className={inputClass} value={form.priceCurrency}
                onChange={e => set("priceCurrency", e.target.value)}>
                <option value="NGN">NGN (₦)</option>
                <option value="USD">USD ($)</option>
              </select>
            </div>
          </div>
          <Button type="submit" variant="primary" disabled={saving}>
            {saving ? "Saving…" : "Add"}
          </Button>
        </form>
      </div>
    </div>
  );
}