"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";

const STATUS_STYLE = {
  pending: { label: "Menunggu", bg: "var(--peach-soft)", text: "var(--peach-text)" },
  accepted: { label: "Diterima", bg: "var(--sage-soft)", text: "var(--sage)" },
  rejected: { label: "Ditolak", bg: "#FCE4E4", text: "#9C3B3B" },
};

export default function ClaimList({ claims, reportId, reportStatus }) {
  const router = useRouter();
  const supabase = createClient();
  const [loadingId, setLoadingId] = useState(null);
  const [handoverLoading, setHandoverLoading] = useState(false);
  const [handoverDone, setHandoverDone] = useState(reportStatus === "closed");

  async function handleDecision(claimId, decision) {
    setLoadingId(claimId);

    await supabase.from("claims").update({ status: decision }).eq("id", claimId);

    if (decision === "accepted") {
      await supabase.from("reports").update({ status: "claimed" }).eq("id", reportId);
    }

    setLoadingId(null);
    router.refresh();
  }

  async function handleHandover(claim) {
    setHandoverLoading(true);

    await supabase.from("reports").update({ status: "closed" }).eq("id", reportId);

    await supabase.from("notifications").insert({
      user_id: claim.claimant_id,
      title: "Barang telah diserahkan",
      message: "Pemilik telah menandai barang sudah diserahkan kepadamu. Terima kasih sudah jujur!",
      link: `/report/${reportId}`,
    });

    setHandoverLoading(false);
    setHandoverDone(true);
    router.refresh();
  }

  if (claims.length === 0) {
    return (
      <div className="text-center py-10 rounded-2xl border" style={{ borderColor: "var(--border)", background: "var(--bg)" }}>
        <p className="text-sm" style={{ color: "var(--ink-soft)" }}>Belum ada yang mengklaim laporan ini.</p>
      </div>
    );
  }

  const acceptedClaim = claims.find((c) => c.status === "accepted");

  return (
    <div className="space-y-3">
      {claims.map((c) => {
        const s = STATUS_STYLE[c.status] || STATUS_STYLE.pending;
        return (
          <div
            key={c.id}
            className="rounded-2xl border p-4"
            style={{ borderColor: "var(--border)", background: "var(--surface)" }}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold text-white flex-shrink-0"
                  style={{ background: "var(--sage)" }}
                >
                  {(c.profiles?.full_name || "U").charAt(0).toUpperCase()}
                </span>
                <p className="font-medium" style={{ color: "var(--ink)" }}>{c.profiles?.full_name || "Pengguna"}</p>
              </div>
              <span className="text-xs px-3 py-1 rounded-full flex-shrink-0" style={{ background: s.bg, color: s.text }}>
                {s.label}
              </span>
            </div>

            <p className="text-sm mt-2" style={{ color: "var(--ink-soft)" }}>{c.message}</p>
            {c.profiles?.phone && (
              <p className="text-sm mt-1 flex items-center gap-1.5" style={{ color: "var(--ink-soft)" }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3-8.7A2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.3 1.8.6 2.6a2 2 0 01-.5 2.1L8 9.6a16 16 0 006 6l1.2-1.2a2 2 0 012.1-.5c.8.3 1.7.5 2.6.6a2 2 0 011.8 2.1z" />
                </svg>
                {c.profiles.phone}
              </p>
            )}

            {c.status === "pending" && reportStatus === "open" && (
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => handleDecision(c.id, "accepted")}
                  disabled={loadingId === c.id}
                  className="inline-flex items-center gap-1.5 text-sm text-white px-4 py-2 rounded-lg disabled:opacity-50"
                  style={{ background: "var(--sage)" }}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Terima
                </button>
                <button
                  onClick={() => handleDecision(c.id, "rejected")}
                  disabled={loadingId === c.id}
                  className="inline-flex items-center gap-1.5 text-sm px-4 py-2 rounded-lg border disabled:opacity-50"
                  style={{ borderColor: "#D9724F", color: "#D9724F" }}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                  Tolak
                </button>
              </div>
            )}

            {c.status === "accepted" && !handoverDone && (
              <button
                onClick={() => handleHandover(c)}
                disabled={handoverLoading}
                className="inline-flex items-center gap-2 text-sm text-white px-4 py-2.5 rounded-lg mt-3 disabled:opacity-60"
                style={{ background: "linear-gradient(90deg, var(--sage) 0%, #A9C08C 100%)" }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 12v6a2 2 0 01-2 2H6a2 2 0 01-2-2v-6" />
                  <polyline points="16 6 12 2 8 6" />
                  <line x1="12" y1="2" x2="12" y2="15" />
                </svg>
                {handoverLoading ? "Memproses..." : "Tandai Barang Sudah Diserahkan"}
              </button>
            )}

            {c.status === "accepted" && handoverDone && (
              <p className="flex items-center gap-1.5 text-sm mt-3" style={{ color: "var(--sage)" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.1V12a10 10 0 11-5.9-9.1" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                Barang sudah diserahkan ke pengklaim ini.
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}