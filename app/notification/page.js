import { createClient } from "@/lib/supabase-server";
import { LeafClusterBottomLeft, PaperPlane } from "../components/ProfileDecor";
import { BellSparkle } from "../components/NotificationDecor";
import NotificationList from "./NotificationList";

export default async function NotificationPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: notifications } = await supabase
    .from("notifications")
    .select("id, title, message, link, is_read, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <main className="relative p-6 max-w-4xl mx-auto w-full notif-header-glow rounded-3xl">
      <LeafClusterBottomLeft className="absolute -left-10 bottom-0 hidden md:block opacity-70 decor-visible pointer-events-none z-0 decor-float-slow" />
      <PaperPlane className="absolute -right-2 top-2 hidden md:block decor-visible pointer-events-none z-0 decor-float decor-delay-2" />

      <div className="relative z-10 flex items-center justify-between flex-wrap gap-4 mb-6">
        <div className="flex items-center gap-3">
          <BellSparkle className="decor-visible notif-icon-wiggle" />
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold" style={{ color: "var(--ink)" }}>
              Notifikasi
            </h1>
            <p className="text-sm flex items-center gap-1" style={{ color: "var(--ink-soft)" }}>
              Tetap update dengan laporan dan aktivitas terbaru.
              <svg width="13" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--clay)" strokeWidth="1.8">
                <path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.6l-1-1a5.5 5.5 0 00-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 000-7.8z" />
              </svg>
            </p>
          </div>
        </div>
      </div>

      <NotificationList notifications={notifications || []} />

      <p className="relative z-10 text-center text-xs mt-6 flex items-center justify-center gap-1" style={{ color: "var(--ink-soft)" }}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--peach)" strokeWidth="2">
          <rect x="4" y="11" width="16" height="9" rx="2" />
          <path d="M8 11V7a4 4 0 018 0v4" />
        </svg>
        Notifikasi akan otomatis terhapus setelah 30 hari.
      </p>
    </main>
  );
}