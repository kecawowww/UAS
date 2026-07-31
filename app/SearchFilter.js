"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CATEGORIES } from "@/lib/categories";

export default function SearchFilter({ initialQuery, initialType, initialCategory, initialSort }) {
  const router = useRouter();
  const [q, setQ] = useState(initialQuery || "");
  const [type, setType] = useState(initialType || "");
  const [category, setCategory] = useState(initialCategory || "");
  const [sort, setSort] = useState(initialSort || "newest");

  function handleSubmit(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (type) params.set("type", type);
    if (category) params.set("category", category);
    if (sort && sort !== "newest") params.set("sort", sort);
    router.push(`/?${params.toString()}`);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-2 mb-6">
      <input
        type="text"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Cari barang..."
        className="border rounded px-3 py-2 flex-1 min-w-[160px]"
        style={{ borderColor: "var(--border)" }}
      />
      <select value={type} onChange={(e) => setType(e.target.value)} className="border rounded px-3 py-2" style={{ borderColor: "var(--border)" }}>
        <option value="">Semua Jenis</option>
        <option value="lost">Hilang</option>
        <option value="found">Ditemukan</option>
      </select>
      <select value={category} onChange={(e) => setCategory(e.target.value)} className="border rounded px-3 py-2" style={{ borderColor: "var(--border)" }}>
        <option value="">Semua Kategori</option>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <select value={sort} onChange={(e) => setSort(e.target.value)} className="border rounded px-3 py-2" style={{ borderColor: "var(--border)" }}>
        <option value="newest">Terbaru</option>
        <option value="oldest">Terlama</option>
      </select>
      <button type="submit" className="text-white rounded px-4 py-2" style={{ background: "var(--ink)" }}>
        Cari
      </button>
    </form>
  );
}