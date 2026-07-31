"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase";

export default function ForgotPasswordPage() {
  const supabase = createClient();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setSent(true);
  }

  return (
    <main className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="w-full max-w-sm space-y-4 border rounded-lg p-6" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
        <h1 className="font-display text-2xl font-semibold text-center" style={{ color: "var(--ink)" }}>Lupa Password</h1>

        {sent ? (
          <p className="text-sm text-center" style={{ color: "var(--sage)" }}>
            Tautan reset password telah dikirim ke {email}. Cek inbox (dan folder spam) kamu.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <p className="text-sm p-2 rounded" style={{ background: "#FCE4E4", color: "#9C3B3B" }}>{error}</p>}
            <div>
              <label className="block text-sm mb-1">Email</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border rounded px-3 py-2" style={{ borderColor: "var(--border)" }} />
            </div>
            <button type="submit" disabled={loading} className="w-full text-white rounded py-2 disabled:opacity-50" style={{ background: "var(--sage)" }}>
              {loading ? "Mengirim..." : "Kirim Tautan Reset"}
            </button>
            <p className="text-sm text-center" style={{ color: "var(--ink-soft)" }}>
              <a href="/login" className="underline">Kembali ke Masuk</a>
            </p>
          </form>
        )}
      </div>
    </main>
  );
}