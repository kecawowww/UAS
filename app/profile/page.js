import Link from "next/link";
import { createClient } from "@/lib/supabase-server";
import ProfileCard from "./ProfileCard";
import EmptyState from "../components/EmptyState";
import { FootprintDuo, FootprintTrail, FloatingMagnifier, BoxHeart, LocationPinBig, LeafClusterBottomLeft, HeartOutline } from "../components/ProfileDecor";

function formatDateTime(iso) {
  const d = new Date(iso);
  const datePart = d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  const timePart = d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
  return `${datePart} \u2022 ${timePart} WIB`;
}

function typeBadge(type) {
  return type === "lost"
    ? { bg: "#FCE4E4", text: "#9C3B3B", label: "Hilang" }
    : { bg: "var(--lavender-soft)", text: "var(--lavender-text)", label: "Ditemukan" };
}

function statusInfo(status) {
  return status === "open"
    ? { label: "Open", color: "var(--sage)" }
    : { label: "Closed", color: "var(--ink-soft)" };
}

export default async function ProfilePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single();

  // Sumber data sama persis dengan yang dipakai di beranda (tabel `reports`),
  // difilter berdasarkan user_id milik akun yang sedang login.
  const { data: myReports } = await supabase
    .from("reports")
    .select("id, title, type, status, category, location, image_url, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <main className="p-6 max-w-4xl mx-auto w-full">
      <ProfileCard profile={profile} email={user.email} />

      <div className="relative mt-10">
        <FloatingMagnifier className="absolute -top-6 right-2 decor-float hidden sm:block" />

        <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "var(--peach-soft)" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--peach)" strokeWidth="2">
                <path d="M14 3v4a1 1 0 001 1h4" />
                <path d="M17 21H7a2 2 0 01-2-2V5a2 2 0 012-2h7l5 5v11a2 2 0 01-2 2z" />
              </svg>
            </span>
            <div>
              <h2 className="font-display text-xl font-semibold" style={{ color: "var(--ink)" }}>Laporan Saya</h2>
              <p className="text-sm" style={{ color: "var(--ink-soft)" }}>Daftar laporan barang hilang atau ditemukan yang pernah kamu buat.</p>
            </div>
          </div>

          <Link
            href="/report/new"
            className="inline-flex items-center gap-2 text-white text-sm px-4 py-2.5 rounded-lg"
            style={{ background: "var(--peach)" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Buat Laporan Baru
          </Link>
        </div>

        {myReports?.length === 0 && (
          <EmptyState title="Belum ada laporan" description="Laporan yang kamu buat akan muncul di sini." />
        )}

        <div className="space-y-3 relative">
          <FootprintDuo className="absolute -left-8 top-16 hidden lg:block opacity-70" />

          {myReports?.map((r) => {
            const tb = typeBadge(r.type);
            const st = statusInfo(r.status);
            return (
              // Link ke halaman detail yang sama persis dengan yang dipakai di beranda
              <Link
                key={r.id}
                href={`/report/${r.id}`}
                className="flex items-center gap-4 rounded-2xl border p-3 transition-shadow hover:shadow-md"
                style={{ borderColor: "var(--border)", background: "var(--surface)" }}
              >
                {r.image_url ? (
                  <img src={r.image_url} alt={r.title} className="w-20 h-20 rounded-xl object-cover flex-shrink-0" />
                ) : (
                  <div className="w-20 h-20 rounded-xl flex-shrink-0 flex items-center justify-center" style={{ background: "var(--sage-soft)" }} />
                )}

                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-semibold" style={{ color: "var(--ink)" }}>{r.title}</h3>
                  <p className="text-sm flex items-center gap-1 mt-0.5" style={{ color: "var(--ink-soft)" }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {r.location}
                  </p>
                  <p className="text-sm flex items-center gap-1 mt-0.5" style={{ color: "var(--ink-soft)" }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="5" width="18" height="16" rx="2" />
                      <line x1="16" y1="3" x2="16" y2="7" />
                      <line x1="8" y1="3" x2="8" y2="7" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    {formatDateTime(r.created_at)}
                  </p>
                  {r.category && (
                    <span className="inline-block text-xs px-2 py-1 rounded-full mt-2" style={{ background: "var(--peach-soft)", color: "var(--peach-text)" }}>
                      Kategori: {r.category}
                    </span>
                  )}
                </div>

                <div className="flex flex-col items-end gap-2 flex-shrink-0">
                  <span className="text-xs px-3 py-1 rounded-full" style={{ background: tb.bg, color: tb.text }}>{tb.label}</span>
                  <span className="text-xs flex items-center gap-1" style={{ color: st.color }}>
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: st.color }} />
                    {st.label}
                  </span>
                </div>

                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--ink-soft)" strokeWidth="2" className="flex-shrink-0">
                  <polyline points="9 6 15 12 9 18" />
                </svg>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl mt-10 py-10 px-6 text-center" style={{ background: "var(--sage-soft)" }}>
        <LeafClusterBottomLeft className="absolute -left-4 bottom-0 hidden sm:block opacity-70" />
        <BoxHeart className="absolute left-4 bottom-2 hidden sm:block" />
        <FootprintTrail className="absolute left-1/3 bottom-0 hidden md:block opacity-60" />
        <LocationPinBig className="absolute right-6 bottom-0 hidden sm:block opacity-80" />
        <HeartOutline className="absolute left-[52%] top-6 hidden sm:block" />
        <p className="font-display text-lg font-medium relative z-10" style={{ color: "var(--ink)" }}>
          Barang bisa hilang,<br className="sm:hidden" /> tapi kebaikan bisa menemukan jalan pulang.
        </p>
      </div>
    </main>
  );
}