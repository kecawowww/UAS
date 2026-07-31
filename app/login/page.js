"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);

    if (error) {
      setError("Email atau password salah");
      return;
    }

    router.push("/");
    router.refresh();
  }

  return (
    <main className="min-h-[70vh] flex items-center justify-center px-4">
      <form onSubmit={handleLogin} className="w-full max-w-sm space-y-4 border rounded-lg p-6" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
        <h1 className="font-display text-2xl font-semibold text-center" style={{ color: "var(--ink)" }}>Masuk</h1>

        {error && <p className="text-sm p-2 rounded" style={{ background: "#FCE4E4", color: "#9C3B3B" }}>{error}</p>}

        <div>
          <label className="block text-sm mb-1">Email</label>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border rounded px-3 py-2" style={{ borderColor: "var(--border)" }} />
        </div>

        <div>
          <label className="block text-sm mb-1">Password</label>
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border rounded px-3 py-2" style={{ borderColor: "var(--border)" }} />
          <p className="text-xs mt-1 text-right">
            <a href="/forgot-password" className="underline" style={{ color: "var(--ink-soft)" }}>Lupa password?</a>
          </p>
        </div>

        <button type="submit" disabled={loading} className="w-full text-white rounded py-2 disabled:opacity-50" style={{ background: "var(--sage)" }}>
          {loading ? "Memproses..." : "Masuk"}
        </button>

        <p className="text-sm text-center" style={{ color: "var(--ink-soft)" }}>
          Belum punya akun? <a href="/register" className="underline">Daftar</a>
        </p>
      </form>
    </main>
  );
}