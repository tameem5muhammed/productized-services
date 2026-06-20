"use client";
import { useState } from "react";
import { Button } from "@/components/atoms";
import { Trash2, Plus } from "lucide-react";
import Link from "next/link";

interface Feature { id: string; label: string; included: boolean; highlight: boolean; order: number; }
interface UseCase  { id: string; label: string; order: number; }
interface Bonus    { id: string; label: string; valueAmount: number | null; valueCurrency: string | null; }
interface Social   { id: string; platform: string; handle: string; url: string; }

interface Pkg {
  id: string; title: string;
  features: Feature[];
  useCases: UseCase[];
  bonuses:  Bonus[];
  socials:  Social[];
}

const inputClass = "border border-border rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-1 focus:ring-primary";

const PLATFORMS = ["whatsapp", "instagram", "twitter", "email", "website", "linkedin"] as const;

// Smart URL builder so you don't have to type mailto:/https:// manually
function buildUrl(platform: string, handle: string) {
  switch (platform) {
    case "email":    return `mailto:${handle}`;
    case "whatsapp": return `https://wa.me/${handle.replace(/[^0-9]/g, "")}`;
    case "instagram":return `https://instagram.com/${handle.replace("@", "")}`;
    case "twitter":  return `https://twitter.com/${handle.replace("@", "")}`;
    case "linkedin": return handle.startsWith("http") ? handle : `https://linkedin.com/in/${handle}`;
    case "website":  return handle.startsWith("http") ? handle : `https://${handle}`;
    default:         return handle;
  }
}

export function ItemsClient({ pkg }: { pkg: Pkg }) {
  const [features, setFeatures] = useState<Feature[]>(pkg.features);
  const [useCases, setUseCases] = useState<UseCase[]>(pkg.useCases);
  const [bonuses,  setBonuses]  = useState<Bonus[]>(pkg.bonuses);
  const [socials,  setSocials]  = useState<Social[]>(pkg.socials);

  // ── Features ──────────────────────────────────────────────────
  const [newFeature, setNewFeature] = useState({ label: "", included: true, highlight: false });

  async function addFeature() {
    if (!newFeature.label.trim()) return;
    const res = await fetch(`/api/admin/packages/${pkg.id}/features`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...newFeature, order: features.length }),
    });
    const data = await res.json();
    if (res.ok) { setFeatures(prev => [...prev, data.feature]); setNewFeature({ label: "", included: true, highlight: false }); }
  }

  async function deleteFeature(id: string) {
    await fetch(`/api/admin/packages/${pkg.id}/features/${id}`, { method: "DELETE" });
    setFeatures(prev => prev.filter(f => f.id !== id));
  }

  // ── Use Cases ─────────────────────────────────────────────────
  const [newUseCase, setNewUseCase] = useState("");

  async function addUseCase() {
    if (!newUseCase.trim()) return;
    const res = await fetch(`/api/admin/packages/${pkg.id}/usecases`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ label: newUseCase, order: useCases.length }),
    });
    const data = await res.json();
    if (res.ok) { setUseCases(prev => [...prev, data.useCase]); setNewUseCase(""); }
  }

  async function deleteUseCase(id: string) {
    await fetch(`/api/admin/packages/${pkg.id}/usecases/${id}`, { method: "DELETE" });
    setUseCases(prev => prev.filter(u => u.id !== id));
  }

  // ── Bonuses ───────────────────────────────────────────────────
  const [newBonus, setNewBonus] = useState({ label: "", valueAmount: "", valueCurrency: "NGN" });

  async function addBonus() {
    if (!newBonus.label.trim()) return;
    const res = await fetch(`/api/admin/packages/${pkg.id}/bonuses`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        label: newBonus.label,
        valueAmount: newBonus.valueAmount ? Number(newBonus.valueAmount) : null,
        valueCurrency: newBonus.valueAmount ? newBonus.valueCurrency : null,
      }),
    });
    const data = await res.json();
    if (res.ok) { setBonuses(prev => [...prev, data.bonus]); setNewBonus({ label: "", valueAmount: "", valueCurrency: "NGN" }); }
  }

  async function deleteBonus(id: string) {
    await fetch(`/api/admin/packages/${pkg.id}/bonuses/${id}`, { method: "DELETE" });
    setBonuses(prev => prev.filter(b => b.id !== id));
  }

  // ── Socials ───────────────────────────────────────────────────
  const [newSocial, setNewSocial] = useState({ platform: "email", handle: "" });

  async function addSocial() {
    if (!newSocial.handle.trim()) return;
    const url = buildUrl(newSocial.platform, newSocial.handle);
    const res = await fetch(`/api/admin/packages/${pkg.id}/socials`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ platform: newSocial.platform, handle: newSocial.handle, url }),
    });
    const data = await res.json();
    if (res.ok) { setSocials(prev => [...prev, data.social]); setNewSocial({ platform: "email", handle: "" }); }
  }

  async function deleteSocial(id: string) {
    await fetch(`/api/admin/packages/${pkg.id}/socials/${id}`, { method: "DELETE" });
    setSocials(prev => prev.filter(s => s.id !== id));
  }

  const fmt = (n: number, c: string) => new Intl.NumberFormat(c === "NGN" ? "en-NG" : "en-US",
    { style: "currency", currency: c, maximumFractionDigits: 0 }).format(n);

  return (
    <div className="space-y-10 max-w-2xl">
      <div className="flex items-center gap-4">
        <Link href={`/admin/packages/${pkg.id}`}
          className="text-sm text-muted-foreground hover:text-foreground">← Back</Link>
        <h1 className="text-2xl font-bold">{pkg.title} — Items</h1>
      </div>

      {/* ── FEATURES ── */}
      <section className="space-y-3">
        <h2 className="font-semibold">Features / Deliverables</h2>
        <div className="rounded-xl border divide-y divide-border">
          {features.map(f => (
            <div key={f.id} className="flex items-center gap-3 px-4 py-2.5">
              <span className={`text-sm flex-1 ${f.highlight ? "font-semibold" : ""} ${!f.included ? "opacity-40 line-through" : ""}`}>
                {f.label}
              </span>
              {f.highlight && <span className="text-xs bg-primary/10 text-primary px-1.5 py-0.5 rounded">highlight</span>}
              {!f.included && <span className="text-xs bg-muted text-muted-foreground px-1.5 py-0.5 rounded">excluded</span>}
              <button onClick={() => deleteFeature(f.id)} className="text-red-500 hover:text-red-600 p-1 rounded hover:bg-red-500/10">
                <Trash2 size={13} />
              </button>
            </div>
          ))}
          {features.length === 0 && <p className="px-4 py-3 text-sm text-muted-foreground">No features yet</p>}
        </div>

        <div className="flex gap-2 flex-wrap">
          <input className={`${inputClass} flex-1 min-w-40`} placeholder="Feature label"
            value={newFeature.label} onChange={e => setNewFeature(p => ({ ...p, label: e.target.value }))}
            onKeyDown={e => e.key === "Enter" && addFeature()} />
          <label className="flex items-center gap-1.5 text-sm cursor-pointer">
            <input type="checkbox" checked={newFeature.included}
              onChange={e => setNewFeature(p => ({ ...p, included: e.target.checked }))} />
            Included
          </label>
          <label className="flex items-center gap-1.5 text-sm cursor-pointer">
            <input type="checkbox" checked={newFeature.highlight}
              onChange={e => setNewFeature(p => ({ ...p, highlight: e.target.checked }))} />
            Highlight
          </label>
          <Button variant="outline" size="sm" icon={<Plus size={13} />} onClick={addFeature}>Add</Button>
        </div>
      </section>

      {/* ── USE CASES ── */}
      <section className="space-y-3">
        <h2 className="font-semibold">Best For / Use Cases</h2>
        <div className="rounded-xl border divide-y divide-border">
          {useCases.map(u => (
            <div key={u.id} className="flex items-center gap-3 px-4 py-2.5">
              <span className="text-sm flex-1">{u.label}</span>
              <button onClick={() => deleteUseCase(u.id)} className="text-red-500 hover:text-red-600 p-1 rounded hover:bg-red-500/10">
                <Trash2 size={13} />
              </button>
            </div>
          ))}
          {useCases.length === 0 && <p className="px-4 py-3 text-sm text-muted-foreground">No use cases yet</p>}
        </div>
        <div className="flex gap-2">
          <input className={`${inputClass} flex-1`} placeholder="e.g. Startups launching a brand"
            value={newUseCase} onChange={e => setNewUseCase(e.target.value)}
            onKeyDown={e => e.key === "Enter" && addUseCase()} />
          <Button variant="outline" size="sm" icon={<Plus size={13} />} onClick={addUseCase}>Add</Button>
        </div>
      </section>

      {/* ── BONUSES ── */}
      <section className="space-y-3">
        <h2 className="font-semibold">Bonuses</h2>
        <div className="rounded-xl border divide-y divide-border">
          {bonuses.map(b => (
            <div key={b.id} className="flex items-center gap-3 px-4 py-2.5">
              <span className="text-sm flex-1">{b.label}</span>
              {b.valueAmount && (
                <span className="text-xs text-muted-foreground">
                  worth {fmt(b.valueAmount, b.valueCurrency ?? "NGN")}
                </span>
              )}
              <button onClick={() => deleteBonus(b.id)} className="text-red-500 hover:text-red-600 p-1 rounded hover:bg-red-500/10">
                <Trash2 size={13} />
              </button>
            </div>
          ))}
          {bonuses.length === 0 && <p className="px-4 py-3 text-sm text-muted-foreground">No bonuses yet</p>}
        </div>
        <div className="flex gap-2 flex-wrap">
          <input className={`${inputClass} flex-1 min-w-40`} placeholder="Bonus label"
            value={newBonus.label} onChange={e => setNewBonus(p => ({ ...p, label: e.target.value }))}
            onKeyDown={e => e.key === "Enter" && addBonus()} />
          <input className={`${inputClass} w-32`} type="number" placeholder="Value (optional)"
            value={newBonus.valueAmount} onChange={e => setNewBonus(p => ({ ...p, valueAmount: e.target.value }))} />
          <select className={inputClass} value={newBonus.valueCurrency}
            onChange={e => setNewBonus(p => ({ ...p, valueCurrency: e.target.value }))}>
            <option value="NGN">NGN</option>
            <option value="USD">USD</option>
          </select>
          <Button variant="outline" size="sm" icon={<Plus size={13} />} onClick={addBonus}>Add</Button>
        </div>
      </section>

      {/* ── SOCIALS / CONTACT ── */}
      <section className="space-y-3">
        <h2 className="font-semibold">Contact / Socials</h2>
        <p className="text-xs text-muted-foreground -mt-2">
          Shown on the detail page sidebar and the downloadable card (email shows in the "Get in touch" button)
        </p>
        <div className="rounded-xl border divide-y divide-border">
          {socials.map(s => (
            <div key={s.id} className="flex items-center gap-3 px-4 py-2.5">
              <span className="text-xs bg-muted px-1.5 py-0.5 rounded capitalize w-20 text-center shrink-0">
                {s.platform}
              </span>
              <span className="text-sm flex-1">{s.handle}</span>
              <button onClick={() => deleteSocial(s.id)} className="text-red-500 hover:text-red-600 p-1 rounded hover:bg-red-500/10">
                <Trash2 size={13} />
              </button>
            </div>
          ))}
          {socials.length === 0 && <p className="px-4 py-3 text-sm text-muted-foreground">No contact methods yet</p>}
        </div>
        <div className="flex gap-2 flex-wrap">
          <select className={inputClass} value={newSocial.platform}
            onChange={e => setNewSocial(p => ({ ...p, platform: e.target.value }))}>
            {PLATFORMS.map(p => <option key={p} value={p} className="capitalize">{p}</option>)}
          </select>
          <input className={`${inputClass} flex-1 min-w-48`}
            placeholder={
              newSocial.platform === "email" ? "hello@youragency.com" :
              newSocial.platform === "whatsapp" ? "+234 800 000 0000" :
              newSocial.platform === "website" ? "youragency.com" :
              "@yourhandle"
            }
            value={newSocial.handle}
            onChange={e => setNewSocial(p => ({ ...p, handle: e.target.value }))}
            onKeyDown={e => e.key === "Enter" && addSocial()} />
          <Button variant="outline" size="sm" icon={<Plus size={13} />} onClick={addSocial}>Add</Button>
        </div>
      </section>
    </div>
  );
}