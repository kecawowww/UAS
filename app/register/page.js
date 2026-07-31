"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";
import { LeafCluster, PaperPlane, HeartOutline } from "../components/ProfileDecor";
import { StarSparkle, RibbonTag, HandHeart } from "../components/HomeDecor";

export default function RegisterPage() {
  const router = useRouter();
  const supabase = createClient();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [birthday, setBirthday] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleRegister(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          phone,
          birthday: birthday || null,
        },
      },
    });

    if (error) {
      setLoading(false);
      setError(error.message);
      return;
    }

    // Fallback: kalau trigger di database hanya menyalin full_name ke tabel
    // profiles (bukan phone/birthday), lengkapi manual di sini selama ada
    // user id yang dikembalikan.
    if (data?.user?.id) {
      await supabase
        .from("profiles")
        .update({ phone, birthday: birthday || null })
        .eq("id", data.user.id);
    }

    setLoading(false);
    router.push("/login?registered=true");
  }

  return (
    <main className="relative min-h-screen flex items-center justify-center px-4 py-16 overflow-hidden">
      {/* Dekorasi sekitar form */}
      <LeafCluster className="absolute left-6 top-10 hidden md:block decor-visible pointer-events-none decor-float-slow" />
      <RibbonTag className="absolute right-10 top-16 hidden md:block decor-visible pointer-events-none decor-float decor-delay-1" />
      <StarSparkle className="absolute left-1/4 bottom-24 hidden md:block decor-visible pointer-events-none decor-float-small" />
      <StarSparkle className="absolute right-1/3 top-1/3 hidden md:block decor-visible pointer-events-none decor-float-small decor-delay-3" />
      <HandHeart className="absolute right-8 bottom-10 hidden md:block decor-visible pointer-events-none decor-float decor-delay-2" />
      <PaperPlane className="absolute left-10 bottom-16 hidden md:block decor-visible pointer-events-none decor-float decor-delay-4" />

      <form
        onSubmit={handleRegister}
        className="hero-fade-up relative z-10 w-full max-w-md space-y-5 rounded-2xl border p-7 md:p-8"
        style={{ borderColor: "var(--border)", background: "var(--surface)" }}
      >
        <div className="text-center mb-2">
          <div className="flex justify-center mb-3">
            <span
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ background: "var(--sage-soft)" }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--sage)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21v-2a4 4 0 014-4h8a4 4 0 014 4v2" />
              </svg>
            </span>
          </div>
          <h1 className="font-display text-2xl font-bold" style={{ color: "var(--ink)" }}>Daftar Akun</h1>
          <p className="text-sm mt-1 flex items-center justify-center gap-1" style={{ color: "var(--ink-soft)" }}>
            Bergabung dan mulai bantu temukan barang
            <HeartOutline className="w-3.5 h-3.5" />
          </p>
        </div>

        {error && (
          <p className="text-sm p-3 rounded-lg" style={{ background: "#FCE4E4", color: "#9C3B3B" }}>
            {error}
          </p>
        )}

        <div>
          <label className="block text-sm mb-1.5" style={{ color: "var(--ink)" }}>Nama Lengkap</label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Contoh: Reza Pratama"
            className="w-full border rounded-xl px-4 py-2.5 text-sm"
            style={{ borderColor: "var(--border)", background: "var(--bg)", color: "var(--ink)" }}
          />
        </div>

        <div>
          <label className="block text-sm mb-1.5" style={{ color: "var(--ink)" }}>Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@email.com"
            className="w-full border rounded-xl px-4 py-2.5 text-sm"
            style={{ borderColor: "var(--border)", background: "var(--bg)", color: "var(--ink)" }}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm mb-1.5" style={{ color: "var(--ink)" }}>No. HP</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="08xxxxxxxxxx"
              className="w-full border rounded-xl px-4 py-2.5 text-sm"
              style={{ borderColor: "var(--border)", background: "var(--bg)", color: "var(--ink)" }}
            />
          </div>
          <div>
            <label className="block text-sm mb-1.5" style={{ color: "var(--ink)" }}>Tanggal Lahir</label>
            <input
              type="date"
              value={birthday}
              onChange={(e) => setBirthday(e.target.value)}
              className="w-full border rounded-xl px-4 py-2.5 text-sm"
              style={{ borderColor: "var(--border)", background: "var(--bg)", color: "var(--ink)" }}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm mb-1.5" style={{ color: "var(--ink)" }}>Password</label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimal 6 karakter"
            className="w-full border rounded-xl px-4 py-2.5 text-sm"
            style={{ borderColor: "var(--border)", background: "var(--bg)", color: "var(--ink)" }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full text-white text-sm font-medium py-3 rounded-xl disabled:opacity-60"
          style={{ background: "linear-gradient(90deg, var(--sage) 0%, #A9C08C 100%)" }}
        >
          {loading ? "Memproses..." : "Daftar"}
        </button>

        <p className="text-sm text-center" style={{ color: "var(--ink-soft)" }}>
          Sudah punya akun?{" "}
          <a href="/login" className="underline" style={{ color: "var(--sage)" }}>
            Masuk
          </a>
        </p>
      </form>
    </main>
  );
}