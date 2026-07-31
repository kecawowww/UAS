"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";
import { LeafCluster, PaperPlane, HeartOutline } from "../components/ProfileDecor";

function formatJoinDate(iso) {
  if (!iso) return "-";
  const d = new Date(iso);
  return d.toLocaleDateString("id-ID", { month: "long", year: "numeric" });
}

export default function ProfileCard({ profile, email }) {
  const router = useRouter();
  const supabase = createClient();

  const [mode, setMode] = useState("view");
  const [fullName, setFullName] = useState(profile?.full_name || "");
  const [phone, setPhone] = useState(profile?.phone || "");
  const [birthday, setBirthday] = useState(profile?.birthday || "");
  const [avatarUrl, setAvatarUrl] = useState(profile?.avatar_url || "");
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");

  async function handleAvatarChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setFormError("");
    const fileExt = file.name.split(".").pop();
    const fileName = `${profile.id}-${Date.now()}.${fileExt}`;

    const { error: uploadErr } = await supabase.storage
      .from("avatars")
      .upload(fileName, file, { upsert: true });

    setUploading(false);

    if (uploadErr) {
      setFormError("Gagal mengunggah foto: " + uploadErr.message);
      return;
    }

    const { data } = supabase.storage.from("avatars").getPublicUrl(fileName);
    setAvatarUrl(data.publicUrl);
  }

  async function handleSave(e) {
    e.preventDefault();
    setLoading(true);
    setFormError("");

    const { error } = await supabase
      .from("profiles")
      .update({ full_name: fullName, phone, birthday: birthday || null, avatar_url: avatarUrl })
      .eq("id", profile.id);

    setLoading(false);

    if (error) {
      setFormError(error.message);
      return;
    }

    setMode("view");
    router.refresh();
  }

  const avatarNode = avatarUrl ? (
    <img src={avatarUrl} alt={fullName || "Foto profil"} className="w-full h-full object-cover rounded-full" />
  ) : (
    <div
      className="w-full h-full rounded-full flex items-center justify-center text-4xl font-display font-semibold"
      style={{ background: "var(--sage-soft)", color: "var(--sage)" }}
    >
      {(fullName || email || "U").charAt(0).toUpperCase()}
    </div>
  );

  return (
    <div
      className="relative overflow-hidden rounded-2xl border p-6 md:p-8"
      style={{ borderColor: "var(--border)", background: "var(--surface)" }}
    >
      <LeafCluster className="absolute top-2 right-2 pointer-events-none" />

      <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8">
        {/* Kolom kiri: avatar asli kamu + identitas */}
        <div className="relative flex flex-col items-center text-center gap-3">
          <div className="relative w-32 h-32 mt-2">
            <div className="absolute inset-[-6px] rounded-full border-2 border-dashed" style={{ borderColor: "var(--sage)" }} />
            <div className="w-32 h-32 rounded-full overflow-hidden border-4" style={{ borderColor: "var(--surface)" }}>
              {avatarNode}
            </div>
            <label
              className="absolute bottom-1 right-1 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer border"
              style={{ background: "var(--surface)", borderColor: "var(--border)" }}
              title="Ganti foto profil"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
                <circle cx="12" cy="13" r="4" />
              </svg>
              <input type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} disabled={uploading} />
            </label>
          </div>
          {uploading && <p className="text-xs" style={{ color: "var(--ink-soft)" }}>Mengunggah foto...</p>}

          <h2 className="font-display text-xl font-semibold" style={{ color: "var(--ink)" }}>
            {fullName || "Pengguna temu.in"}
          </h2>

          <span
            className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full"
            style={{ background: "var(--sage-soft)", color: "var(--sage)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--sage)" }} />
            Anggota Aktif
          </span>

          <p className="font-display italic text-sm max-w-[220px]" style={{ color: "var(--ink-soft)" }}>
            &ldquo;Barang bisa hilang, tapi kebaikan bisa menemukan jalan pulang.&rdquo;
          </p>

          <div
            className="flex items-center gap-2 text-xs rounded-xl border px-3 py-2 mt-2"
            style={{ borderColor: "var(--border)", background: "var(--bg)" }}
          >
            <span className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: "var(--sage-soft)" }}>
              <HeartOutline />
            </span>
            <span style={{ color: "var(--ink-soft)" }}>
              Bergabung sejak<br />
              <b style={{ color: "var(--ink)" }}>{formatJoinDate(profile?.created_at)}</b>
            </span>
          </div>
        </div>

        {/* Kolom kanan: informasi / form edit */}
        <div className="relative">
          <PaperPlane className="absolute -top-1 right-0 hidden md:block" />

          <div className="flex items-center gap-2 mb-4">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <h3 className="font-display text-lg font-semibold" style={{ color: "var(--ink)" }}>Informasi Pribadi</h3>
          </div>

          {mode === "view" ? (
            <div className="space-y-2">
              <InfoRow icon="mail" label="Email" value={email} />
              <InfoRow icon="user" label="Nama Lengkap" value={fullName || "-"} />
              <InfoRow icon="phone" label="No. HP" value={phone || "-"} />
              <InfoRow icon="lock" label="Password" value="********" href="/forgot-password" />
              <InfoRow icon="mail" label="Email Kamu" onClick={() => setMode("edit")} />
              <InfoRow icon="calendar" label="Ultah Kamu" value={birthday ? new Date(birthday).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) : ""} onClick={() => setMode("edit")} />
              <InfoRow icon="settings" label="Pengaturan Akun" onClick={() => setMode("edit")} />

              <button
                onClick={() => setMode("edit")}
                className="mt-4 inline-flex items-center gap-2 text-white text-sm px-4 py-2.5 rounded-lg"
                style={{ background: "var(--sage)" }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                  <path d="M18.5 2.5a2.1 2.1 0 013 3L12 15l-4 1 1-4z" />
                </svg>
                Edit Profil
              </button>
            </div>
          ) : (
            <form onSubmit={handleSave} className="space-y-3">
              {formError && <p className="text-sm p-2 rounded" style={{ background: "#FCE4E4", color: "#9C3B3B" }}>{formError}</p>}

              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--ink-soft)" }}>Nama Lengkap</label>
                <input value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full border rounded-lg px-3 py-2" style={{ borderColor: "var(--border)" }} />
              </div>
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--ink-soft)" }}>No. HP</label>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full border rounded-lg px-3 py-2" style={{ borderColor: "var(--border)" }} />
              </div>
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--ink-soft)" }}>Tanggal Lahir</label>
                <input type="date" value={birthday} onChange={(e) => setBirthday(e.target.value)} className="w-full border rounded-lg px-3 py-2" style={{ borderColor: "var(--border)" }} />
              </div>

              <div className="flex gap-2 pt-2">
                <button type="submit" disabled={loading} className="text-white text-sm px-4 py-2.5 rounded-lg disabled:opacity-50" style={{ background: "var(--sage)" }}>
                  {loading ? "Menyimpan..." : "Simpan Perubahan"}
                </button>
                <button type="button" onClick={() => setMode("view")} className="text-sm px-4 py-2.5 rounded-lg border" style={{ borderColor: "var(--border)", color: "var(--ink)" }}>
                  Batal
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value, href, onClick }) {
  const icons = {
    mail: <path d="M4 4h16v16H4zM22 6l-10 7L2 6" />,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21v-2a4 4 0 014-4h8a4 4 0 014 4v2" /></>,
    phone: <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3-8.7A2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.3 1.8.6 2.6a2 2 0 01-.5 2.1L8 9.6a16 16 0 006 6l1.2-1.2a2 2 0 012.1-.5c.8.3 1.7.5 2.6.6a2 2 0 011.8 2.1z" />,
    lock: <><rect x="4" y="11" width="16" height="9" rx="2" /><path d="M8 11V7a4 4 0 018 0v4" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><line x1="16" y1="3" x2="16" y2="7" /><line x1="8" y1="3" x2="8" y2="7" /><line x1="3" y1="10" x2="21" y2="10" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.6 1.6 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.6 1.6 0 00-1.8-.3 1.6 1.6 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.6 1.6 0 00-1-1.5 1.6 1.6 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.6 1.6 0 00.3-1.8 1.6 1.6 0 00-1.5-1H3a2 2 0 110-4h.1a1.6 1.6 0 001.5-1 1.6 1.6 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.6 1.6 0 001.8.3H9a1.6 1.6 0 001-1.5V3a2 2 0 114 0v.1a1.6 1.6 0 001 1.5 1.6 1.6 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.6 1.6 0 00-.3 1.8V9a1.6 1.6 0 001.5 1H21a2 2 0 110 4h-.1a1.6 1.6 0 00-1.5 1z" /></>,
  };

  const content = (
    <div
      className="flex items-center justify-between gap-3 rounded-xl border px-4 py-3"
      style={{ borderColor: "var(--border)", background: "var(--bg)", cursor: onClick || href ? "pointer" : "default" }}
    >
      <div className="flex items-center gap-3">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--sage)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {icons[icon]}
        </svg>
        <span className="text-sm" style={{ color: "var(--ink)" }}>{label}</span>
      </div>
      <div className="flex items-center gap-2">
        {value && <span className="text-sm" style={{ color: "var(--ink-soft)" }}>{value}</span>}
        {(href || onClick) && (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--ink-soft)" strokeWidth="2">
            <polyline points="9 6 15 12 9 18" />
          </svg>
        )}
      </div>
    </div>
  );

  if (href) return <a href={href} className="block w-full text-left">{content}</a>;
  if (onClick) return <button type="button" onClick={onClick} className="w-full text-left">{content}</button>;
  return content;
}
