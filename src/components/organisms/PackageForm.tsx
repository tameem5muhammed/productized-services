"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Package, Tier, Category } from "@/types";
import { Button } from "@/components/atoms";

interface PackageFormProps {
  tiers:      Tier[];
  categories: Category[];
  initial?:   Partial<Package>;
  packageId?: string;
}

export function PackageForm({ tiers, categories, initial, packageId }: PackageFormProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error,  setError]  = useState("");

  const [form, setForm] = useState({
    title:         initial?.title         ?? "",
    subtitle:      initial?.subtitle      ?? "",
    description:   initial?.description   ?? "",
    priceAmount:   initial?.price?.amount ?? 0,
    priceCurrency: initial?.price?.currency ?? "NGN",
    tierId:        initial?.tier?.id      ?? tiers[0]?.id ?? "",
    categoryId:    initial?.category?.id  ?? categories[0]?.id ?? "",
    isHighlighted: initial?.isHighlighted ?? false,
    slug:          initial?.slug          ?? "",
  });

  function set(field: string, value: unknown) {
    setForm(prev => ({ ...prev, [field]: value }));
  }

  // Auto-generate slug from title
  function handleTitleChange(value: string) {
    set("title", value);
    if (!packageId) {
      set("slug", value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const url    = packageId ? `/api/admin/packages/${packageId}` : "/api/admin/packages";
    const method = packageId ? "PATCH" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      router.push("/admin");
      router.refresh();
    } else {
      const data = await res.json();
      setError(data.error ?? "Something went wrong");
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!packageId) return;
    if (!confirm("Delete this package? This cannot be undone.")) return;

    const res = await fetch(`/api/admin/packages/${packageId}`, { method: "DELETE" });
    if (res.ok) {
      router.push("/admin");
      router.refresh();
    }
  }

  const inputClass = "w-full border border-border rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-1 focus:ring-primary";
  const labelClass = "block text-xs font-medium text-muted-foreground mb-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && <p className="text-sm text-red-500 bg-red-500/10 px-3 py-2 rounded-lg">{error}</p>}

      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className={labelClass}>Title</label>
          <input className={inputClass} value={form.title} onChange={e => handleTitleChange(e.target.value)} required />
        </div>

        <div className="col-span-2">
          <label className={labelClass}>Slug (URL)</label>
          <input className={inputClass} value={form.slug} onChange={e => set("slug", e.target.value)} required />
        </div>

        <div className="col-span-2">
          <label className={labelClass}>Subtitle</label>
          <input className={inputClass} value={form.subtitle} onChange={e => set("subtitle", e.target.value)} />
        </div>

        <div className="col-span-2">
          <label className={labelClass}>Description (what you get)</label>
          <textarea className={inputClass} rows={4} value={form.description} onChange={e => set("description", e.target.value)} required />
        </div>

        <div>
          <label className={labelClass}>Price</label>
          <input className={inputClass} type="number" value={form.priceAmount} onChange={e => set("priceAmount", Number(e.target.value))} required />
        </div>

        <div>
          <label className={labelClass}>Currency</label>
          <select className={inputClass} value={form.priceCurrency} onChange={e => set("priceCurrency", e.target.value)}>
            <option value="NGN">NGN (₦)</option>
            <option value="USD">USD ($)</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>Tier</label>
          <select className={inputClass} value={form.tierId} onChange={e => set("tierId", e.target.value)}>
            {tiers.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
          </select>
        </div>

        <div>
          <label className={labelClass}>Category</label>
          <select className={inputClass} value={form.categoryId} onChange={e => set("categoryId", e.target.value)}>
            {categories.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
        </div>

        <div className="col-span-2 flex items-center gap-2">
          <input
            type="checkbox"
            id="highlighted"
            checked={form.isHighlighted}
            onChange={e => set("isHighlighted", e.target.checked)}
            className="rounded"
          />
          <label htmlFor="highlighted" className="text-sm">Mark as "Most Popular"</label>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t">
        {packageId && (
          <Button type="button" variant="ghost" onClick={handleDelete}
            className="text-red-500 hover:text-red-600 hover:bg-red-500/10">
            Delete package
          </Button>
        )}
        <div className="flex gap-2 ml-auto">
          <Button type="button" variant="outline" onClick={() => router.push("/admin")}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" disabled={saving}>
            {saving ? "Saving…" : packageId ? "Save changes" : "Create package"}
          </Button>
        </div>
      </div>
    </form>
  );
}