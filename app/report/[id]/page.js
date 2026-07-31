import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase-server";
import ClaimForm from "./ClaimForm";
import ClaimList from "./ClaimList";
import DeleteButton from "./DeleteButton";
import Gallery from "./Gallery";

export default async function ReportDetailPage({ params }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: report } = await supabase
    .from("reports")
    .select("*, profiles(full_name)")
    .eq("id", id)
    .single();

  if (!report) notFound();

  const { data: images } = await supabase
    .from("report_images")
    .select("image_url")
    .eq("report_id", id)
    .order("created_at", { ascending: true });

  const galleryImages = images?.length > 0 ? images.map((i) => i.image_url) : report.image_url ? [report.image_url] : [];

  const { data: { user } } = await supabase.auth.getUser();
  const isOwner = user?.id === report.user_id;

  let claims = [];
  if (isOwner) {
    const { data } = await supabase
      .from("claims")
      .select("*, profiles(full_name, phone)")
      .eq("report_id", report.id)
      .order("created_at", { ascending: false });
    claims = data || [];
  }

  let acceptedAt = null;
  if (report.status === "claimed") {
    const { data: acceptedClaim } = await supabase
      .from("claims")
      .select("updated_at")
      .eq("report_id", report.id)
      .eq("status", "accepted")
      .order("updated_at", { ascending: false })
      .limit(1)
      .single();
    acceptedAt = acceptedClaim?.updated_at || null;
  }

  return (
    <main className="p-6 max-w-2xl mx-auto w-full">
      <Gallery images={galleryImages} title={report.title} />

      <div className="flex items-center gap-2 flex-wrap">
        <span
          className="text-xs px-2 py-1 rounded"
          style={{
            background: report.type === "lost" ? "#FCE4E4" : "#E3F2E1",
            color: report.type === "lost" ? "#9C3B3B" : "#3F6B3F",
          }}
        >
          {report.type === "lost" ? "Hilang" : "Ditemukan"}
        </span>
        {report.category && (
          <span className="text-xs px-2 py-1 rounded" style={{ background: "var(--sage-soft)", color: "var(--sage)" }}>
            {report.category}
          </span>
        )}
      </div>

      <h1 className="font-display text-2xl font-semibold mt-2" style={{ color: "var(--ink)" }}>{report.title}</h1>
      <p className="text-sm mt-1" style={{ color: "var(--ink-soft)" }}>
        {report.location} - Dilaporkan oleh {report.profiles?.full_name || "Pengguna"}
      </p>
      <p className="mt-4" style={{ color: "var(--ink)" }}>{report.description}</p>

      {report.location && (
        <div className="mt-4 rounded-lg overflow-hidden border" style={{ borderColor: "var(--border)" }}>
          <iframe
            title="Lokasi"
            width="100%"
            height="200"
            style={{ border: 0 }}
            loading="lazy"
            src={`https://www.google.com/maps?q=${encodeURIComponent(report.location)}&output=embed`}
          />
        </div>
      )}

      <div className="mt-6 border-t pt-4" style={{ borderColor: "var(--border)" }}>
        <h2 className="font-display text-sm font-semibold mb-2" style={{ color: "var(--ink)" }}>Riwayat</h2>
        <ul className="text-sm space-y-1" style={{ color: "var(--ink-soft)" }}>
          <li>Laporan dibuat &middot; {new Date(report.created_at).toLocaleString("id-ID")}</li>
          {acceptedAt && <li>Klaim diterima &middot; {new Date(acceptedAt).toLocaleString("id-ID")}</li>}
        </ul>
      </div>

      {!isOwner && user && report.status === "open" && <ClaimForm reportId={report.id} />}

      {!user && (
        <p className="mt-6 text-sm" style={{ color: "var(--ink-soft)" }}>
          <a href="/login" className="underline">Masuk</a> untuk mengklaim barang ini.
        </p>
      )}

      {isOwner && (
        <div className="mt-8">
          <h2 className="font-display text-lg font-semibold mb-3" style={{ color: "var(--ink)" }}>Daftar Klaim ({claims.length})</h2>
          <ClaimList claims={claims} reportId={report.id} reportStatus={report.status} />
          <div className="mt-4 flex gap-4">
            <Link href={`/report/${report.id}/edit`} className="text-sm underline" style={{ color: "var(--sage)" }}>
              Edit laporan
            </Link>
            <DeleteButton reportId={report.id} />
          </div>
        </div>
      )}
    </main>
  );
}