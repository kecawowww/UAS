import Link from "next/link";
import { createClient } from "@/lib/supabase-server";
import EmptyState from "../components/EmptyState";

export default async function MyClaimsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: claims } = await supabase
    .from("claims")
    .select("*, reports(id, title, type, image_url, status)")
    .eq("claimant_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <main className="p-6 max-w-2xl mx-auto w-full">
      <h1 className="font-display text-2xl font-semibold mb-4" style={{ color: "var(--ink)" }}>Klaim Saya</h1>

      {claims?.length === 0 && (
        <EmptyState title="Belum ada klaim" description="Klaim yang kamu ajukan akan muncul di sini." />
      )}

      <div className="space-y-3">
        {claims?.map((c) => (
          <Link
            key={c.id}
            href={`/report/${c.reports?.id}`}
            className="block border rounded-lg p-3 transition-shadow hover:shadow-md"
            style={{ borderColor: "var(--border)", background: "var(--surface)" }}
          >
            <div className="flex items-center justify-between">
              <p className="font-medium" style={{ color: "var(--ink)" }}>{c.reports?.title}</p>
              <span
                className="text-xs px-2 py-1 rounded"
                style={{
                  background: c.status === "accepted" ? "#E3F2E1" : c.status === "rejected" ? "#FCE4E4" : "#FFF3D6",
                  color: c.status === "accepted" ? "#3F6B3F" : c.status === "rejected" ? "#9C3B3B" : "#8A6A1D",
                }}
              >
                {c.status}
              </span>
            </div>
            <p className="text-sm mt-1" style={{ color: "var(--ink-soft)" }}>{c.message}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}