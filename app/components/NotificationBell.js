"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase";

export default function NotificationBell({ userId, initialUnread }) {
  const [unread, setUnread] = useState(initialUnread);

  useEffect(() => {
    if (!userId) return;
    const supabase = createClient();

    const channel = supabase
      .channel("notifications-" + userId)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "notifications", filter: `user_id=eq.${userId}` },
        async () => {
          const { count } = await supabase
            .from("notifications")
            .select("*", { count: "exact", head: true })
            .eq("user_id", userId)
            .eq("is_read", false);
          setUnread(count || 0);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId]);

  return (
    <Link href="/notifications" className="relative hover:opacity-70">
      Notifikasi
      {unread > 0 && (
        <span className="absolute -top-2 -right-3 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center" style={{ background: "var(--clay)" }}>
          {unread}
        </span>
      )}
    </Link>
  );
}