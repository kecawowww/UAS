"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";
import { CATEGORIES } from "@/lib/categories";

export default function EditForm({ report }) {
  const router = useRouter();
  const supabase = createClient();

  const [title, setTitle] = useState(report.title || "");
  const [description, setDescription] = useState(report.description || "");
  const [category, setCategory] = useState(report.category || "");
  const [location, setLocation] = useState(report.location || "");
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  function handleFileChange(e) {
    const selected = Array.from(e.target.files || []);
    setFiles(selected);
    setPreviews(selected.map((f) => URL.createObjectURL(f)));
  }

  function validate() {
    const errs = {};
    if (!title.trim()) errs.title = "Judul wajib diisi.";
    if (!category) errs.category = "Pilih kategori barang.";
    if (!location.trim()) errs.location = "Lokasi wajib diisi.";
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!validate()) return;
    setLoading(true);

    const { data: { user } } = await supabase.auth.getUser();

    const newUrls = [];
    for (const file of files) {
      const fileExt = file.name.split(".").pop();
      const fileName = `${user.id}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${fileExt}`;
      const { error: uploadError } = await supabase.storage.from("report-images").upload(fileName, file);
      if (uploadError) {
        setError("Gagal upload foto: " + uploadError.message);
        setLoading(false);
        return;
      }
      const { data: publicUrlData } = supabase.storage.from("report-images").getPublicUrl(fileName);
      newUrls.push(publicUrlData.publicUrl);
    }

    const updatePayload = { title, description, category, location };
    if (newUrls.length > 0 && !report.image_url) {
      updatePayload.image_url = newUrls[0];
    }

    const { error: updateError } = await supabase.from("reports").update(updatePayload).eq("id", report.id);

    if (updateError) {
      setError(updateError.message);
      setLoading(false);
      return;
    }

    if (newUrls.length > 0) {
      const rows = newUrls.map((url) => ({ report_id: report.id, image_url: url }));
      const { error: imagesError } = await supabase.from("report_images").insert(rows);
      if (imagesError) {
        console.error("Gagal simpan report_images:", imagesError);
        setError("Gagal menyimpan foto baru: " + imagesError.message);
        setLoading(false);
        return;
      }
    }

    setLoading(false);
    router.push(`/report/${report.id}`);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {error && <p className="text-sm p-2 rounded" style={{ background: "#FCE4E4", color: "#9C3B3B" }}>{error}</p>}

      <div>
        <label className="block text-sm mb-1">Judul</label>
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border rounded px-3 py-2" style={{ borderColor: fieldErrors.title ? "var(--clay)" : "var(--border)" }} />
        {fieldErrors.title && <p className="text-xs mt-1" style={{ color: "var(--clay)" }}>{fieldErrors.title}</p>}
      </div>

      <div>
        <label className="block text-sm mb-1">Kategori</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border rounded px-3 py-2" style={{ borderColor: fieldErrors.category ? "var(--clay)" : "var(--border)" }}>
          <option value="">Pilih kategori</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        {fieldErrors.category && <p className="text-xs mt-1" style={{ color: "var(--clay)" }}>{fieldErrors.category}</p>}
      </div>

      <div>
        <label className="block text-sm mb-1">Lokasi</label>
        <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} className="w-full border rounded px-3 py-2" style={{ borderColor: fieldErrors.location ? "var(--clay)" : "var(--border)" }} />
        {fieldErrors.location && <p className="text-xs mt-1" style={{ color: "var(--clay)" }}>{fieldErrors.location}</p>}
      </div>

      <div>
        <label className="block text-sm mb-1">Deskripsi</label>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border rounded px-3 py-2" style={{ borderColor: "var(--border)" }} rows={4} />
      </div>

      <div>
        <label className="block text-sm mb-1">Tambah Foto (opsional)</label>
        <input type="file" accept="image/*" multiple onChange={handleFileChange} className="w-full" />
        {previews.length > 0 && (
          <div className="grid grid-cols-3 gap-2 mt-2">
            {previews.map((src, i) => (
              <img key={i} src={src} alt={`Preview ${i + 1}`} className="w-full h-24 object-cover rounded-lg border" style={{ borderColor: "var(--border)" }} />
            ))}
          </div>
        )}
      </div>

      <button type="submit" disabled={loading} className="w-full text-white rounded py-2 disabled:opacity-50" style={{ background: "var(--sage)" }}>
        {loading ? "Menyimpan..." : "Simpan Perubahan"}
      </button>
    </form>
  );
}