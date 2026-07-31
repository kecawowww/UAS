import Link from "next/link";
import { createClient } from "@/lib/supabase-server";
import EmptyState from "./components/EmptyState";
import { StarSparkle, CloudSoft, HandHeart, OrbitDots, RibbonTag } from "./components/HomeDecor";
import HomeFilters from "./HomeFilters";

function typeBadge(type) {
  return type === "lost"
    ? { bg: "#FCE4E4", text: "#9C3B3B", label: "Hilang" }
    : { bg: "var(--sage-soft)", text: "var(--sage)", label: "Ditemukan" };
}

export default async function HomePage({ searchParams }) {
  const supabase = await createClient();
  const params = await searchParams;

  const q = params?.q || "";
  const type = params?.type || "";
  const category = params?.category || "";
  const sort = params?.sort || "newest";

  let query = supabase.from("reports").select("id, title, type, status, category, location, image_url, created_at");

  if (q) query = query.ilike("title", `%${q}%`);
  if (type) query = query.eq("type", type);
  if (category) query = query.eq("category", category);
  query = query.order("created_at", { ascending: sort === "oldest" });

  const { data: reports } = await query;

  const { count: activeCount } = await supabase
    .from("reports")
    .select("*", { count: "exact", head: true })
    .eq("status", "open");

  const { count: returnedCount } = await supabase
    .from("reports")
    .select("*", { count: "exact", head: true })
    .eq("status", "closed");

  return (
    <main className="relative max-w-6xl mx-auto w-full px-6 pb-16">
      {/* ===== Hero ===== */}
      <section className="relative pt-10 pb-8 text-center overflow-hidden">
        <CloudSoft className="absolute -left-4 top-2 hidden md:block decor-visible pointer-events-none decor-float-slow" />
        <CloudSoft className="absolute -right-6 top-10 hidden md:block decor-visible pointer-events-none decor-float-slow decor-delay-2 scale-x-[-1]" />
        <StarSparkle className="absolute left-1/4 top-4 hidden sm:block decor-visible pointer-events-none decor-float-small" />
        <StarSparkle className="absolute right-1/4 top-16 hidden sm:block decor-visible pointer-events-none decor-float-small decor-delay-3" />
        <OrbitDots className="absolute -right-10 bottom-0 hidden lg:block decor-visible pointer-events-none decor-spin-slow opacity-70" />
        <HandHeart className="absolute -left-8 bottom-0 hidden lg:block decor-visible pointer-events-none decor-float decor-delay-1" />

        <div className="hero-fade-up relative z-10">
          <span
            className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full mb-4"
            style={{ background: "var(--peach-soft)", color: "var(--peach-text)" }}
          >
            <RibbonTag className="w-3.5 h-3.5" />
            Platform lapor & temu barang kampus
          </span>
          <h1 className="font-display text-3xl md:text-4xl font-bold" style={{ color: "var(--ink)" }}>
            Daftar Laporan
          </h1>
          <p className="text-sm mt-2" style={{ color: "var(--ink-soft)" }}>
            Temukan kembali barangmu, atau bantu orang lain menemukan miliknya.
          </p>

          <div className="flex items-center justify-center gap-3 mt-5 flex-wrap">
            <span
              className="stat-pill inline-flex items-center gap-2 text-sm px-4 py-2 rounded-full border"
              style={{ borderColor: "var(--border)", background: "var(--surface)", color: "var(--ink)" }}
            >
              <span className="w-2 h-2 rounded-full" style={{ background: "var(--sage)" }} />
              {activeCount ?? 0} laporan aktif
            </span>
            <span
              className="stat-pill inline-flex items-center gap-2 text-sm px-4 py-2 rounded-full border"
              style={{ borderColor: "var(--border)", background: "var(--surface)", color: "var(--ink)" }}
            >
              <span className="w-2 h-2 rounded-full" style={{ background: "var(--peach)" }} />
              {returnedCount ?? 0} sudah kembali ke pemiliknya
            </span>
          </div>
        </div>
      </section>

      {/* ===== Filter & search ===== */}
      <HomeFilters initialQ={q} initialType={type} initialCategory={category} initialSort={sort} />

      {/* ===== Grid laporan ===== */}
      {(!reports || reports.length === 0) ? (
        <EmptyState title="Belum ada laporan" description="Coba ubah kata kunci atau filter pencarianmu." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
          {reports.map((r, i) => {
            const tb = typeBadge(r.type);
            return (
              <Link
                key={r.id}
                href={`/report/${r.id}`}
                className="report-card rounded-2xl border overflow-hidden flex flex-col"
                style={{ borderColor: "var(--border)", background: "var(--surface)", animationDelay: `${i * 40}ms` }}
              >
                <div className="w-full h-44 overflow-hidden" style={{ background: "var(--bg)" }}>
                  {r.image_url ? (
                    <img src={r.image_url} alt={r.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--sage)" strokeWidth="1.5">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <path d="M21 15l-5-5L5 21" />
                      </svg>
                    </div>
                  )}
                </div>

                <div className="p-4 flex-1 flex flex-col gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs px-2.5 py-1 rounded-full" style={{ background: tb.bg, color: tb.text }}>{tb.label}</span>
                    {r.category && (
                      <span className="text-xs px-2.5 py-1 rounded-full" style={{ background: "var(--peach-soft)", color: "var(--peach-text)" }}>
                        {r.category}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-semibold" style={{ color: "var(--ink)" }}>{r.title}</h3>
                  <p className="text-sm flex items-center gap-1" style={{ color: "var(--ink-soft)" }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {r.location}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </main>
  );
}