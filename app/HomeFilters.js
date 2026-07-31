"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const CATEGORIES = ["Elektronik", "Dompet & Aksesoris", "Tas & Koper", "Dokumen", "Kunci", "Pakaian", "Lainnya"];

export default function HomeFilters({ initialQ, initialType, initialCategory, initialSort }) {
  const router = useRouter();
  const [q, setQ] = useState(initialQ || "");
  const [type, setType] = useState(initialType || "");
  const [category, setCategory] = useState(initialCategory || "");
  const [sort, setSort] = useState(initialSort || "newest");

  function applyFilters(e) {
    e?.preventDefault();
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (type) params.set("type", type);
    if (category) params.set("category", category);
    if (sort && sort !== "newest") params.set("sort", sort);
    router.push(`/?${params.toString()}`);
  }

  return (
    <form
      onSubmit={applyFilters}
      className="relative z-10 flex flex-col sm:flex-row items-stretch gap-3 rounded-2xl border p-3"
      style={{ borderColor: "var(--border)", background: "var(--surface)" }}
    >
      <div className="relative flex-1">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--ink-soft)" strokeWidth="2" className="absolute left-3 top-1/2 -translate-y-1/2">
          <circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Cari barang..."
          className="w-full border rounded-xl pl-9 pr-3 py-2.5 text-sm"
          style={{ borderColor: "var(--border)", background: "var(--bg)", color: "var(--ink)" }}
        />
      </div>

      <SelectField value={type} onChange={setType} placeholder="Semua Jenis" options={[
        { value: "", label: "Semua Jenis" },
        { value: "lost", label: "Hilang" },
        { value: "found", label: "Ditemukan" },
      ]} />

      <SelectField value={category} onChange={setCategory} placeholder="Semua Kategori" options={[
        { value: "", label: "Semua Kategori" },
        ...CATEGORIES.map((c) => ({ value: c, label: c })),
      ]} />

      <SelectField value={sort} onChange={setSort} placeholder="Terbaru" options={[
        { value: "newest", label: "Terbaru" },
        { value: "oldest", label: "Terlama" },
      ]} />

      <button
        type="submit"
        className="search-btn inline-flex items-center justify-center gap-2 text-sm font-medium px-5 py-2.5 rounded-xl text-white"
        style={{ background: "var(--ink)" }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        Cari
      </button>
    </form>
  );
}

function SelectField({ value, onChange, options }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none border rounded-xl pl-3 pr-9 py-2.5 text-sm w-full sm:w-auto"
        style={{ borderColor: "var(--border)", background: "var(--bg)", color: "var(--ink)" }}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--ink-soft)" strokeWidth="2" className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </div>
  );
}