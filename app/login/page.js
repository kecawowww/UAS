"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { PaperPlane, LeafClusterBottomLeft } from "../components/ProfileDecor";
import { SparkleDot } from "../components/ReportDecor";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const supabase = createClient();

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) { setError("Email atau password salah."); return; }
    router.push("/");
    router.refresh();
  }

  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden px-4"
      style={{ background: "linear-gradient(135deg, var(--sage-soft), var(--peach-soft) 60%, var(--lavender-soft))" }}>

      {/* Blob dekorasi besar */}
      <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full opacity-40 decor-float-slow"
        style={{ background: "var(--sage)", filter: "blur(60px)" }} />
      <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full opacity-40 decor-float"
        style={{ background: "var(--peach)", filter: "blur(70px)" }} />

      {/* Ikon-ikon mengambang */}
      <PaperPlane className="absolute left-10 top-16 hidden md:block decor-float decor-delay-1 opacity-90" />
      <SparkleDot className="absolute right-16 top-24 hidden md:block decor-float-small decor-delay-3" />
      <LeafClusterBottomLeft className="absolute -left-6 bottom-0 hidden lg:block opacity-80 decor-float-slow" />
      <FloatingEmoji className="absolute right-10 top-1/3 hidden md:block" emoji="🌱" delayClass="decor-delay-2" />
      <FloatingEmoji className="absolute left-1/4 bottom-16 hidden md:block" emoji="✨" delayClass="decor-delay-4" />
      <FloatingEmoji className="absolute right-1/4 bottom-10 hidden md:block" emoji="💌" delayClass="decor-delay-1" />

      {/* Kartu login */}
      <div className="relative z-10 w-full max-w-md rounded-3xl border shadow-xl backdrop-blur-sm p-8"
        style={{ borderColor: "var(--border)", background: "color-mix(in srgb, var(--surface) 92%, transparent)" }}>

        <div className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-3 decor-float-small"
            style={{ background: "var(--sage-soft)" }}>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="var(--sage)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z" />
            </svg>
          </div>
          <h1 className="font-display text-2xl font-bold" style={{ color: "var(--ink)" }}>Selamat datang kembali</h1>
          <p className="text-sm mt-1" style={{ color: "var(--ink-soft)" }}>Masuk untuk melanjutkan aktivitasmu</p>
        </div>

        {error && (
          <div className="mb-4 text-sm px-4 py-2 rounded-xl" style={{ background: "#FCE4E4", color: "#9C3B3B" }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-sm font-medium" style={{ color: "var(--ink)" }}>Email</label>
            <input
              type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className="w-full mt-1 px-4 py-2.5 rounded-xl border outline-none transition-all focus:ring-2"
              style={{ borderColor: "var(--border)", background: "var(--surface)", color: "var(--ink)" }}
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium" style={{ color: "var(--ink)" }}>Password</label>
              <a href="/forgot-password" className="text-xs underline" style={{ color: "var(--sage)" }}>Lupa sandi?</a>
            </div>
            <input
              type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full mt-1 px-4 py-2.5 rounded-xl border outline-none transition-all focus:ring-2"
              style={{ borderColor: "var(--border)", background: "var(--surface)", color: "var(--ink)" }}
            />
          </div>

          <button type="submit" disabled={loading}
            className="w-full py-2.5 rounded-xl font-medium transition-transform hover:-translate-y-0.5 disabled:opacity-60"
            style={{ background: "var(--sage)", color: "var(--surface)" }}>
            {loading ? "Memproses..." : "Masuk"}
          </button>
        </form>

        <p className="text-center text-sm mt-5" style={{ color: "var(--ink-soft)" }}>
          Belum punya akun?{" "}
          <a href="/register" className="font-medium underline" style={{ color: "var(--sage)" }}>Daftar</a>
        </p>
      </div>
    </main>
  );
}

function FloatingEmoji({ emoji, className = "", delayClass = "" }) {
  return (
    <span className={`text-3xl select-none decor-float-small ${delayClass} ${className}`}>
      {emoji}
    </span>
  );
}