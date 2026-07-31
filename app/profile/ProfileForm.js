"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";

export default function ProfileForm({ profile, email }) {
  const router = useRouter();
  const supabase = createClient();

  const [fullName, setFullName] = useState(profile?.full_name || "");
  const [phone, setPhone] = useState(profile?.phone || "");
  const [avatarUrl, setAvatarUrl] = useState(profile?.avatar_url || "");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  async function handleAvatarChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadError("");
    const fileExt = file.name.split(".").pop();
    const fileName = `${profile.id}-${Date.now()}.${fileExt}`;

    const { error: uploadErr } = await supabase.storage
      .from("avatars")
      .upload(fileName, file, { upsert: true });

    setUploading(false);

    if (uploadErr) {
      setUploadError("Gagal mengunggah foto: " + uploadErr.message);
      return;
    }

    const { data } = supabase.storage.from("avatars").getPublicUrl(fileName);
    setAvatarUrl(data.publicUrl);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setSaved(false);

    await supabase
      .from("profiles")
      .update({ full_name: fullName, phone, avatar_url: avatarUrl })
      .eq("id", profile.id);

    setLoading(false);
    setSaved(true);
    router.refresh();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 border rounded-lg p-4"
      style={{ borderColor: "var(--border)", background: "var(--surface)" }}
    >
      <div className="flex items-center gap-4">
        {avatarUrl ? (
          <img src={avatarUrl} alt="Foto profil" className="w-16 h-16 rounded-full object-cover border" style={{ borderColor: "var(--border)" }} />
        ) : (
          <div className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-medium" style={{ background: "var(--sage-soft)", color: "var(--sage)" }}>
            {(fullName || email || "U").charAt(0).toUpperCase()}
          </div>
        )}
        <div>
          <label className="text-sm block mb-1" style={{ color: "var(--ink-soft)" }}>Foto Profil</label>
          <input type="file" accept="image/*" onChange={handleAvatarChange} disabled={uploading} className="text-sm" />
          {uploading && <p className="text-xs mt-1" style={{ color: "var(--ink-soft)" }}>Mengunggah...</p>}
          {uploadError && <p className="text-xs mt-1" style={{ color: "var(--clay)" }}>{uploadError}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm mb-1">Email</label>
        <input value={email} disabled className="w-full border rounded px-3 py-2" style={{ borderColor: "var(--border)", background: "var(--bg)" }} />
      </div>
      <div>
        <label className="block text-sm mb-1">Nama Lengkap</label>
        <input value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full border rounded px-3 py-2" style={{ borderColor: "var(--border)" }} />
      </div>
      <div>
        <label className="block text-sm mb-1">No. HP</label>
        <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full border rounded px-3 py-2" style={{ borderColor: "var(--border)" }} />
      </div>
      <button type="submit" disabled={loading} className="text-white rounded px-4 py-2 disabled:opacity-50" style={{ background: "var(--sage)" }}>
        {loading ? "Menyimpan..." : "Simpan"}
      </button>
      {saved && <span className="text-sm ml-2" style={{ color: "var(--sage)" }}>Tersimpan.</span>}
    </form>
  );
}