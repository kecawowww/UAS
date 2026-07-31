"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const supabase = createClient();

  async function handleReset(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setLoading(false);
    if (error) { setError("Gagal mengirim email. Coba lagi."); return; }
    setSent(true);
  }

  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden px-4"
      style={{ background: "linear-gradient(135deg, var(--sage-soft), var(--peach-soft) 60%, var(--lavender-soft))" }}>

      <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full opacity-40 decor-float-slow"
        style={{ background: "var(--lavender-soft)", filter: "blur(60px)" }} />
      <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full opacity-40 decor-float"
        style={{ background: "var(--sage)", filter: "blur(70px)" }} />
      <span className="absolute left-10 top-16 text-3xl hidden md:block decor-float-small">🔑</span>
      <span className="absolute right-14 bottom-24 text-3xl hidden md:block decor-float decor-delay-2">📩</span>

      <div className="relative z-10 w-full max-w-md rounded-3xl border shadow-xl backdrop-blur-sm p-8"
        style={{ borderColor: "var(--border)", background: "color-mix(in srgb, var(--surface) 92%, transparent)" }}>

        {!sent ? (
          <>
            <div className="flex flex-col items-center mb-6">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-3 decor-float-small"
                style={{ background: "var(--peach-soft)" }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--peach-text)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="10" rx="2" />
                  <path d="M7 11V7a5 5 0 0110 0v4" />
                </svg>
              </div>
              <h1 className="font-display text-2xl font-bold text-center" style={{ color: "var(--ink)" }}>Lupa kata sandi?</h1>
              <p className="text-sm mt-1 text-center" style={{ color: "var(--ink-soft)" }}>
                Masukkan email kamu, kami kirim link untuk atur ulang sandi.
              </p>
            </div>

            {error && (
              <div className="mb-4 text-sm px-4 py-2 rounded-xl" style={{ background: "#FCE4E4", color: "#9C3B3B" }}>
                {error}
              </div>
            )}

            <form onSubmit={handleReset} className="space-y-4">
              <div>
                <label className="text-sm font-medium" style={{ color: "var(--ink)" }}>Email</label>
                <input
                  type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full mt-1 px-4 py-2.5 rounded-xl border outline-none focus:ring-2"
                  style={{ borderColor: "var(--border)", background: "var(--surface)", color: "var(--ink)" }}
                />
              </div>
              <button type="submit" disabled={loading}
                className="w-full py-2.5 rounded-xl font-medium transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                style={{ background: "var(--sage)", color: "var(--surface)" }}>
                {loading ? "Mengirim..." : "Kirim Link Reset"}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3"
              style={{ background: "var(--sage-soft)" }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--sage)" strokeWidth="2">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h2 className="font-display text-xl font-bold" style={{ color: "var(--ink)" }}>Email terkirim!</h2>
            <p className="text-sm mt-2" style={{ color: "var(--ink-soft)" }}>
              Cek inbox <b>{email}</b> untuk link atur ulang sandi. Jangan lupa cek folder spam juga ya.
            </p>
          </div>
        )}

        <p className="text-center text-sm mt-5" style={{ color: "var(--ink-soft)" }}>
          Ingat sandinya?{" "}
          <Link href="/login" className="font-medium underline" style={{ color: "var(--sage)" }}>Kembali ke login</Link>
        </p>
      </div>
    </main>
  );
}