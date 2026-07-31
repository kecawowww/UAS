"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";

export default function ClaimList({ claims, reportId, reportStatus }) {
  const router = useRouter();
  const supabase = createClient();
  const [loadingId, setLoadingId] = useState(null);

  async function handleDecision(claimId, decision) {
    setLoadingId(claimId);

    await supabase.from("claims").update({ status: decision }).eq("id", claimId);

    if (decision === "accepted") {
      await supabase.from("reports").update({ status: "claimed" }).eq("id", reportId);
    }

    setLoadingId(null);
    router.refresh();
  }

  if (claims.length === 0) {
    return <p className="text-gray-500 text-sm">Belum ada yang mengklaim.</p>;
  }

  return (
    <div className="space-y-3">
      {claims.map((c) => (
        <div key={c.id} className="border rounded-lg p-3">
          <div className="flex items-center justify-between">
            <p className="font-medium">{c.profiles?.full_name || "Pengguna"}</p>
            <span
              className={`text-xs px-2 py-1 rounded ${
                c.status === "accepted"
                  ? "bg-green-100 text-green-700"
                  : c.status === "rejected"
                  ? "bg-red-100 text-red-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {c.status}
            </span>
          </div>
          <p className="text-sm text-gray-600 mt-1">{c.message}</p>
          {c.profiles?.phone && (
            <p className="text-sm text-gray-500 mt-1">No. HP: {c.profiles.phone}</p>
          )}

          {c.status === "pending" && reportStatus === "open" && (
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => handleDecision(c.id, "accepted")}
                disabled={loadingId === c.id}
                className="text-sm bg-green-600 text-white rounded px-3 py-1 disabled:opacity-50"
              >
                Terima
              </button>
              <button
                onClick={() => handleDecision(c.id, "rejected")}
                disabled={loadingId === c.id}
                className="text-sm bg-red-600 text-white rounded px-3 py-1 disabled:opacity-50"
              >
                Tolak
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}