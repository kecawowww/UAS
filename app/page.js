import Link from "next/link";
import { createClient } from "@/lib/supabase-server";
import SearchFilter from "./SearchFilter";
import EmptyState from "./components/EmptyState";
import { categoryStyle } from "@/lib/categoryColor";

export default async function HomePage({ searchParams }) {
  const params = await searchParams;
  const type = params?.type || "";
  const q = params?.q || "";
  const category = params?.category || "";
  const sort = params?.sort || "newest";

  const supabase = await createClient();

  let query = supabase
    .from("reports")
    .select("id, title, type, category, location, image_url, status, created_at")
    .eq("status", "open")
    .order("created_at", { ascending: sort === "oldest" });

  if (type === "lost" || type === "found") {
    query = query.eq("type", type);
  }
  if (category) {
    query = query.eq("category", category);
  }
  if (q) {
    query = query.ilike("title", `%${q}%`);
  }

  const { data: reports, error } = await query;

  const { count: activeCount } = await supabase.from("reports").select("*", { count: "exact", head: true }).eq("status", "open");
  const { count: resolvedCount } = await supabase.from("reports").select("*", { count: "exact", head: true }).eq("status", "claimed");

  return (
    <main className="p-6 max-w-5xl mx-auto w-full">
      <h1 className="font-display text-3xl font-semibold mb-2" style={{ color: "var(--ink)" }}>Daftar Laporan</h1>
      <p className="font-mono text-xs mb-6" style={{ color: "var(--ink-soft)" }}>
        {activeCount || 0} laporan aktif &middot; {resolvedCount || 0} sudah kembali ke pemiliknya
      </p>

      <SearchFilter initialQuery={q} initialType={type} initialCategory={category} initialSort={sort} />

      {error && <p className="text-red-600">Gagal memuat data: {error.message}</p>}

      {reports && reports.length === 0 && (
        <EmptyState title="Belum ada laporan" description="Jadilah yang pertama melaporkan barang hilang atau ditemukan." />
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {reports?.map((r) => {
          const cat = categoryStyle(r.category);
          return (
            <Link
              key={r.id}
              href={`/report/${r.id}`}
              className="border rounded-lg overflow-hidden transition-all duration-200 hover:scale-[1.02] hover:shadow-lg"
              style={{ borderColor: "var(--border)", background: "var(--surface)" }}
            >
              {r.image_url ? (
                <img src={r.image_url} alt={r.title} className="w-full h-40 object-cover" />
              ) : (
                <div className="w-full h-40 flex items-center justify-center" style={{ background: "var(--sage-soft)", color: "var(--ink-soft)" }}>
                  Tidak ada gambar
                </div>
              )}
              <div className="p-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs px-2 py-1 rounded" style={{ background: r.type === "lost" ? "#FCE4E4" : "#E3F2E1", color: r.type === "lost" ? "#9C3B3B" : "#3F6B3F" }}>
                    {r.type === "lost" ? "Hilang" : "Ditemukan"}
                  </span>
                  {r.category && (
                    <span className="text-xs px-2 py-1 rounded" style={{ background: cat.bg, color: cat.text }}>
                      {r.category}
                    </span>
                  )}
                </div>
                <h2 className="font-display font-medium mt-2" style={{ color: "var(--ink)" }}>{r.title}</h2>
                <p className="text-sm" style={{ color: "var(--ink-soft)" }}>{r.location}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}