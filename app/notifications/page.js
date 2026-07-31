import { createClient } from "@/lib/supabase-server";
import Link from "next/link";
import MarkAllRead from "./MarkAllRead";
import EmptyState from "../components/EmptyState";

export default async function NotificationsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: notifications } = await supabase
    .from("notifications")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <main className="p-6 max-w-2xl mx-auto w-full">
      <div className="flex items-center justify-between mb-4">
        <h1 className="font-display text-2xl font-semibold" style={{ color: "var(--ink)" }}>Notifikasi</h1>
        <MarkAllRead />
      </div>

      {notifications?.length === 0 && (
        <EmptyState title="Belum ada notifikasi" description="Kabar terbaru soal laporan dan klaimmu akan muncul di sini." />
      )}

      <div className="space-y-2">
        {notifications?.map((n) => (
          <Link
            key={n.id}
            href={n.link || "#"}
            className="block border rounded-lg p-3"
            style={{ borderColor: "var(--border)", background: n.is_read ? "var(--surface)" : "var(--sage-soft)" }}
          >
            <p className="font-medium" style={{ color: "var(--ink)" }}>{n.title}</p>
            <p className="text-sm" style={{ color: "var(--ink-soft)" }}>{n.message}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}