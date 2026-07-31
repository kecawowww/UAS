"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";

export default function ResetPasswordPage() {
  const router = useRouter();
  const supabase = createClient();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("Password minimal 6 karakter.");
      return;
    }
    if (password !== confirm) {
      setError("Konfirmasi password tidak cocok.");
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    router.push("/login");
  }

  return (
    <main className="min-h-[70vh] flex items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4 border rounded-lg p-6" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
        <h1 className="font-display text-2xl font-semibold text-center" style={{ color: "var(--ink)" }}>Atur Password Baru</h1>

        {error && <p className="text-sm p-2 rounded" style={{ background: "#FCE4E4", color: "#9C3B3B" }}>{error}</p>}

        <div>
          <label className="block text-sm mb-1">Password Baru</label>
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border rounded px-3 py-2" style={{ borderColor: "var(--border)" }} />
        </div>
        <div>
          <label className="block text-sm mb-1">Konfirmasi Password</label>
          <input type="password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} className="w-full border rounded px-3 py-2" style={{ borderColor: "var(--border)" }} />
        </div>

        <button type="submit" disabled={loading} className="w-full text-white rounded py-2 disabled:opacity-50" style={{ background: "var(--sage)" }}>
          {loading ? "Menyimpan..." : "Simpan Password"}
        </button>
      </form>
    </main>
  );
}