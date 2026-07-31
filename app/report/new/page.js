"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";
import {
  BackpackIcon,
  WalletIcon,
  MagnifierBig,
  LeafBranch,
  PaperPlaneCircle,
  SparkleDot,
  DashedCircle,
  BoxHeartSmall,
  CompassFloat,
} from "../../components/ReportDecor";

const CATEGORIES = [
  "Elektronik",
  "Dompet & Aksesoris",
  "Tas & Koper",
  "Dokumen",
  "Kunci",
  "Pakaian",
  "Lainnya",
];

const TITLE_MAX = 60;
const DESC_MAX = 300;

export default function NewReportPage() {
  const router = useRouter();
  const supabase = createClient();
  const fileInputRef = useRef(null);

  const [type, setType] = useState("lost");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [files, setFiles] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function handleFilesSelected(e) {
    const selected = Array.from(e.target.files || []);
    if (!selected.length) return;
    setFiles((prev) => [...prev, ...selected].slice(0, 6));
  }

  function handleDrop(e) {
    e.preventDefault();
    const dropped = Array.from(e.dataTransfer.files || []);
    if (!dropped.length) return;
    setFiles((prev) => [...prev, ...dropped].slice(0, 6));
  }

  function removeFile(idx) {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!title.trim() || !category || !location.trim()) {
      setError("Judul, kategori, dan lokasi wajib diisi.");
      return;
    }

    setSubmitting(true);

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setError("Kamu harus login terlebih dahulu.");
      setSubmitting(false);
      return;
    }

    const uploadedUrls = [];
    for (const file of files) {
      const ext = file.name.split(".").pop();
      const fileName = `${user.id}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

      const { error: uploadErr } = await supabase.storage
        .from("report-images")
        .upload(fileName, file);

      if (uploadErr) {
        console.error("Upload gagal:", uploadErr);
        setError("Gagal upload foto (" + file.name + "): " + uploadErr.message);
        setSubmitting(false);
        return;
      }

      const { data: publicUrlData } = supabase.storage.from("report-images").getPublicUrl(fileName);
      uploadedUrls.push(publicUrlData.publicUrl);
    }

    const { data: inserted, error: insertErr } = await supabase
      .from("reports")
      .insert({
        user_id: user.id,
        type,
        title: title.trim(),
        category,
        location: location.trim(),
        description: description.trim(),
        image_url: uploadedUrls[0] || null,
        status: "open",
      })
      .select()
      .single();

    if (insertErr) {
      setError(insertErr.message);
      setSubmitting(false);
      return;
    }

    if (uploadedUrls.length > 0) {
      const rows = uploadedUrls.map((url) => ({ report_id: inserted.id, image_url: url }));
      const { error: imagesErr } = await supabase.from("report_images").insert(rows);
      if (imagesErr) {
        console.error("Gagal simpan report_images:", imagesErr);
        setError("Laporan tersimpan, tapi sebagian foto gagal disimpan: " + imagesErr.message);
        setSubmitting(false);
        return;
      }
    }

    setSubmitting(false);
    router.push(`/report/${inserted.id}`);
  }

  return (
    <main className="relative p-6 max-w-3xl mx-auto w-full">
      {/* Dekorasi kiri & kanan */}
      <BackpackIcon className="absolute -left-24 top-64 hidden xl:block opacity-90 decor-float decor-visible pointer-events-none z-0" />
      <LeafBranch className="absolute -left-28 bottom-4 hidden xl:block opacity-90 decor-float-slow decor-delay-2 decor-visible pointer-events-none z-0" />
      <WalletIcon className="absolute -right-24 top-64 hidden xl:block opacity-90 decor-float-rotate decor-delay-1 decor-visible pointer-events-none z-0" />
      <MagnifierBig className="absolute -right-20 top-[600px] hidden xl:block opacity-90 decor-float decor-delay-3 decor-visible pointer-events-none z-0" />
      <SparkleDot className="absolute right-6 top-16 hidden xl:block decor-float-small decor-visible pointer-events-none z-0" />
      <SparkleDot className="absolute left-6 top-48 hidden xl:block decor-float-small decor-delay-4 decor-visible pointer-events-none z-0" />

      {/* Header */}
      <div className="text-center mb-8 relative z-10">
        <div className="flex justify-center mb-3">
          <PaperPlaneCircle />
        </div>
        <h1 className="font-display text-3xl font-bold" style={{ color: "var(--ink)" }}>
          Buat Laporan Baru
        </h1>
        <p className="text-sm mt-1 flex items-center justify-center gap-1" style={{ color: "var(--ink-soft)" }}>
          Bantu orang lain menemukan barangnya
          <BoxHeartSmall className="w-4 h-4 inline-block" />
        </p>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="relative z-10 rounded-2xl border p-6 md:p-8 space-y-6"
        style={{ borderColor: "var(--border)", background: "var(--surface)" }}
      >
        {error && (
          <p className="text-sm p-3 rounded-lg" style={{ background: "#FCE4E4", color: "#9C3B3B" }}>
            {error}
          </p>
        )}

        {/* Jenis Laporan */}
        <div>
          <FieldLabel icon="doc" text="Jenis Laporan" />
          <div className="relative">
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full appearance-none border rounded-xl px-4 py-3 pr-10 text-sm"
              style={{ borderColor: "var(--border)", background: "var(--bg)", color: "var(--ink)" }}
            >
              <option value="lost">Barang Hilang</option>
              <option value="found">Barang Ditemukan</option>
            </select>
            <ChevronDown />
          </div>
        </div>

        {/* Judul Laporan */}
        <div>
          <FieldLabel icon="pencil" text="Judul Laporan" />
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value.slice(0, TITLE_MAX))}
            placeholder="Contoh: Dompet coklat"
            className="w-full border rounded-xl px-4 py-3 text-sm"
            style={{ borderColor: "var(--border)", background: "var(--bg)", color: "var(--ink)" }}
          />
          <div className="flex justify-between mt-1">
            <span className="text-xs" style={{ color: "var(--ink-soft)" }}>Buat judul singkat dan jelas agar mudah dikenali</span>
            <span className="text-xs" style={{ color: "var(--ink-soft)" }}>{title.length}/{TITLE_MAX}</span>
          </div>
        </div>

        {/* Kategori */}
        <div>
          <FieldLabel icon="grid" text="Kategori" />
          <div className="relative">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full appearance-none border rounded-xl px-4 py-3 pr-10 text-sm"
              style={{ borderColor: "var(--border)", background: "var(--bg)", color: category ? "var(--ink)" : "var(--ink-soft)" }}
            >
              <option value="">Pilih kategori</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <ChevronDown />
          </div>
        </div>

        {/* Lokasi Terakhir */}
        <div>
          <FieldLabel icon="pin" text="Lokasi Terakhir" />
          <div className="relative">
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Contoh: Gedung FEB lantai 2"
              className="w-full border rounded-xl px-4 py-3 pr-10 text-sm"
              style={{ borderColor: "var(--border)", background: "var(--bg)", color: "var(--ink)" }}
            />
            <svg
              width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--sage)" strokeWidth="2"
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <circle cx="12" cy="12" r="8" />
              <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
            </svg>
          </div>
          <p className="text-xs mt-1" style={{ color: "var(--ink-soft)" }}>Lokasi terakhir kali kamu melihat atau kehilangan barang</p>
        </div>

        {/* Deskripsi */}
        <div>
          <FieldLabel icon="doc-lines" text="Deskripsi" />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value.slice(0, DESC_MAX))}
            placeholder="Berikan deskripsi detail tentang barang (warna, merek, ciri khusus, dll.)"
            rows={4}
            className="w-full border rounded-xl px-4 py-3 text-sm resize-none"
            style={{ borderColor: "var(--border)", background: "var(--bg)", color: "var(--ink)" }}
          />
          <div className="flex justify-between mt-1">
            <span className="text-xs" style={{ color: "var(--ink-soft)" }}>Semakin detail deskripsinya, semakin besar peluang ditemukan</span>
            <span className="text-xs" style={{ color: "var(--ink-soft)" }}>{description.length}/{DESC_MAX}</span>
          </div>
        </div>

        {/* Foto Barang */}
        <div>
          <FieldLabel icon="camera" text="Foto Barang (bisa lebih dari satu)" />
          <div
            onClick={() => fileInputRef.current?.click()}
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            className="relative border-2 border-dashed rounded-xl py-10 px-4 text-center cursor-pointer transition-colors"
            style={{ borderColor: "var(--border)", background: "var(--bg)" }}
          >
            <div className="flex justify-center mb-3">
              <div className="w-11 h-11 rounded-full flex items-center justify-center" style={{ background: "var(--sage-soft)" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--sage)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 14.9A5 5 0 016 5.3a6.5 6.5 0 0112.6 1.8A4.5 4.5 0 0119 15" />
                  <polyline points="12 12 12 21" />
                  <polyline points="8.5 15.5 12 12 15.5 15.5" />
                </svg>
              </div>
            </div>
            <p className="text-sm font-medium" style={{ color: "var(--ink)" }}>Klik untuk upload foto</p>
            <p className="text-sm" style={{ color: "var(--ink-soft)" }}>atau drag &amp; drop file di sini</p>
            <p className="text-xs mt-3" style={{ color: "var(--ink-soft)" }}>Format: JPG, PNG, HEIC (Maks. 5MB per file)</p>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleFilesSelected}
            />
          </div>

          {files.length > 0 && (
            <div className="flex flex-wrap gap-3 mt-4">
              {files.map((f, idx) => (
                <div key={idx} className="relative w-20 h-20 rounded-xl overflow-hidden border" style={{ borderColor: "var(--border)" }}>
                  <img src={URL.createObjectURL(f)} alt={f.name} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeFile(idx)}
                    className="absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs text-white"
                    style={{ background: "rgba(0,0,0,0.5)" }}
                  >
                    &times;
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3 rounded-xl font-medium text-white transition-transform hover:-translate-y-0.5 disabled:opacity-60"
          style={{ background: "var(--sage)" }}
        >
          {submitting ? "Menyimpan..." : "Kirim Laporan"}
        </button>
      </form>
    </main>
  );
}

function FieldLabel({ icon, text }) {
  const icons = {
    doc: <><path d="M14 2v5a1 1 0 001 1h5" /><path d="M17 21H7a2 2 0 01-2-2V5a2 2 0 012-2h7l5 5v11a2 2 0 01-2 2z" /></>,
    pencil: <><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" /><path d="M18.5 2.5a2.1 2.1 0 013 3L12 15l-4 1 1-4z" /></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    pin: <><path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" /></>,
    "doc-lines": <><path d="M14 2v5a1 1 0 001 1h5" /><path d="M17 21H7a2 2 0 01-2-2V5a2 2 0 012-2h7l5 5v11a2 2 0 01-2 2z" /><line x1="8" y1="13" x2="16" y2="13" /><line x1="8" y1="17" x2="13" y2="17" /></>,
    camera: <><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" /><circle cx="12" cy="13" r="4" /></>,
  };
  return (
    <div className="flex items-center gap-2 mb-2">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--sage)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {icons[icon]}
      </svg>
      <label className="text-sm font-medium" style={{ color: "var(--ink)" }}>{text}</label>
    </div>
  );
}

function ChevronDown() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--ink-soft)" strokeWidth="2"
      className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}