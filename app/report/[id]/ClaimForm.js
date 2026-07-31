"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";

export default function ClaimForm({ reportId }) {
  const router = useRouter();
  const supabase = createClient();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { data: { user } } = await supabase.auth.getUser();

    const { error } = await supabase.from("claims").insert({
      report_id: reportId,
      claimant_id: user.id,
      message,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setSent(true);
    router.refresh();
  }

  if (sent) {
    return (
      <p className="mt-6 text-sm text-green-700 bg-green-50 p-3 rounded">
        Klaim terkirim. Pemilik laporan akan dihubungi.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-3">
      <label className="block text-sm font-medium">Klaim barang ini</label>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <textarea required value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Jelaskan ciri-ciri barang atau bukti kepemilikan..." className="w-full border rounded px-3 py-2" rows={3} />
      <button type="submit" disabled={loading} className="bg-black text-white rounded px-4 py-2 disabled:opacity-50">
        {loading ? "Mengirim..." : "Kirim Klaim"}
      </button>
    </form>
  );
}