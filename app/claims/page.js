import Link from "next/link";
import { createClient } from "@/lib/supabase-server";
import EmptyState from "../components/EmptyState";
import { HandHeart, StarSparkle } from "../components/HomeDecor";

function formatDateTime(iso) {
  const d = new Date(iso);
  const datePart = d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  const timePart = d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
  return `${datePart} \u2022 ${timePart} WIB`;
}

function claimStatusInfo(status) {
  if (status === "accepted") return { label: "Disetujui", bg: "var(--sage-soft)", text: "var(--sage)" };
  if (status === "rejected") return { label: "Ditolak", bg: "#FCE4E4", text: "#9C3B3B" };
  return { label: "Menunggu", bg: "var(--peach-soft)", text: "var(--peach-text)" };
}

export default async function ClaimsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Klaim yang diajukan oleh user ini, digabung dengan data laporan terkait
  const { data: myClaims } = await supabase
    .from("claims")
    .select("id, status, message, created_at, report:reports(id, title, type, location, image_url)")
    .eq("claimant_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <main className="relative max-w-4xl mx-auto w-full px-6 pb-16">
      <section className="relative pt-10 pb-6 text-center overflow-hidden">
        <StarSparkle className="absolute left-1/4 top-2 hidden sm:block decor-visible pointer-events-none decor-float-small" />
        <StarSparkle className="absolute right-1/4 top-10 hidden sm:block decor-visible pointer-events-none decor-float-small decor-delay-2" />
        <HandHeart className="absolute -left-6 bottom-0 hidden lg:block decor-visible pointer-events-none decor-float decor-delay-1" />

        <div className="hero-fade-up relative z-10">
          <h1 className="font-display text-2xl md:text-3xl font-bold" style={{ color: "var(--ink)" }}>
            Klaim Saya
          </h1>
          <p className="text-sm mt-2" style={{ color: "var(--ink-soft)" }}>
            Daftar klaim yang pernah kamu ajukan atas barang temuan.
          </p>
        </div>
      </section>

      {(!myClaims || myClaims.length === 0) ? (
        <EmptyState title="Belum ada klaim" description="Klaim yang kamu ajukan atas barang temuan akan muncul di sini." />
      ) : (
        <div className="space-y-3">
          {myClaims.map((c) => {
            const st = claimStatusInfo(c.status);
            const r = c.report;
            return (
              <Link
                key={c.id}
                href={r ? `/report/${r.id}` : "#"}
                className="report-card flex items-center gap-4 rounded-2xl border p-3"
                style={{ borderColor: "var(--border)", background: "var(--surface)" }}
              >
                {r?.image_url ? (
                  <img src={r.image_url} alt={r.title} className="w-20 h-20 rounded-xl object-cover flex-shrink-0" />
                ) : (
                  <div className="w-20 h-20 rounded-xl flex-shrink-0 flex items-center justify-center" style={{ background: "var(--sage-soft)" }} />
                )}

                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-semibold" style={{ color: "var(--ink)" }}>{r?.title || "Laporan telah dihapus"}</h3>
                  {r?.location && (
                    <p className="text-sm flex items-center gap-1 mt-0.5" style={{ color: "var(--ink-soft)" }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0118 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      {r.location}
                    </p>
                  )}
                  <p className="text-sm flex items-center gap-1 mt-0.5" style={{ color: "var(--ink-soft)" }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="5" width="18" height="16" rx="2" />
                      <line x1="16" y1="3" x2="16" y2="7" />
                      <line x1="8" y1="3" x2="8" y2="7" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    {formatDateTime(c.created_at)}
                  </p>
                  {c.message && (
                    <p className="text-sm mt-1 line-clamp-1" style={{ color: "var(--ink-soft)" }}>&ldquo;{c.message}&rdquo;</p>
                  )}
                </div>

                <span className="text-xs px-3 py-1 rounded-full flex-shrink-0" style={{ background: st.bg, color: st.text }}>
                  {st.label}
                </span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--ink-soft)" strokeWidth="2" className="flex-shrink-0">
                  <polyline points="9 6 15 12 9 18" />
                </svg>
              </Link>
            );
          })}
        </div>
      )}
    </main>
  );
}