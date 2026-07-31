"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";
import { SpiderThread, EmptyHeart } from "../components/NotificationDecor";

const TYPE_STYLE = {
  klaim: { bg: "#FCE4E4", iconBg: "#FCE4E4", stroke: "#B0555F", badgeBg: "#FCE4E4", badgeText: "#9C3B3B", badgeLabel: "Baru", icon: "wallet" },
  dilihat: { bg: "var(--sage-soft)", iconBg: "var(--sage-soft)", stroke: "var(--sage)", badgeBg: "var(--sage-soft)", badgeText: "var(--sage)", badgeLabel: "Informasi", icon: "chat" },
  sukses: { bg: "var(--lavender-soft)", iconBg: "var(--lavender-soft)", stroke: "var(--lavender-text)", badgeBg: "var(--lavender-soft)", badgeText: "var(--lavender-text)", badgeLabel: "Sukses", icon: "shield" },
  pengingat: { bg: "var(--peach-soft)", iconBg: "var(--peach-soft)", stroke: "var(--peach)", badgeBg: "var(--peach-soft)", badgeText: "var(--peach-text)", badgeLabel: "Pengingat", icon: "bell" },
};

// Tabel notifications tidak punya kolom "type", jadi jenisnya ditebak dari judul
function inferType(title = "") {
  const t = title.toLowerCase();
  if (t.includes("klaim baru")) return "klaim";
  if (t.includes("dilihat")) return "dilihat";
  if (t.includes("berhasil") || t.includes("diperbarui") || t.includes("disetujui") || t.includes("accepted")) return "sukses";
  return "pengingat";
}

function timeAgo(iso) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const min = Math.floor(diffMs / 60000);
  if (min < 1) return "Baru saja";
  if (min < 60) return `${min} menit yang lalu`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr} jam yang lalu`;
  const day = Math.floor(hr / 24);
  return `${day} hari yang lalu`;
}

function NotifIcon({ type }) {
  const s = TYPE_STYLE[type] || TYPE_STYLE.pengingat;
  const paths = {
    wallet: <><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M17 12h.01" /></>,
    chat: <><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" /></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></>,
    bell: <><path d="M6 8a6 6 0 0112 0c0 7 3 9 3 9H3s3-2 3-9z" /><path d="M10.3 21a1.94 1.94 0 003.4 0" /></>,
  };
  return (
    <span className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: s.iconBg }}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={s.stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {paths[s.icon]}
      </svg>
    </span>
  );
}

export default function NotificationList({ notifications }) {
  const [tab, setTab] = useState("all");
  const [items, setItems] = useState(notifications);
  const router = useRouter();
  const supabase = createClient();

  const counts = useMemo(() => ({
    all: items.length,
    unread: items.filter((n) => !n.is_read).length,
    read: items.filter((n) => n.is_read).length,
  }), [items]);

  const filtered = items.filter((n) => {
    if (tab === "unread") return !n.is_read;
    if (tab === "read") return n.is_read;
    return true;
  });

  async function markAllRead() {
    setItems((prev) => prev.map((n) => ({ ...n, is_read: true })));
    await supabase.from("notifications").update({ is_read: true }).eq("is_read", false);
    router.refresh();
  }

  async function handleOpen(n) {
    if (!n.is_read) {
      setItems((prev) => prev.map((it) => (it.id === n.id ? { ...it, is_read: true } : it)));
      await supabase.from("notifications").update({ is_read: true }).eq("id", n.id);
    }
    if (n.link) router.push(n.link);
  }

  return (
    <div className="relative z-10">
      <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
        <div className="inline-flex rounded-xl border p-1 gap-1" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
          <TabButton active={tab === "all"} onClick={() => setTab("all")} label="Semua" count={counts.all} icon="grid" />
          <TabButton active={tab === "unread"} onClick={() => setTab("unread")} label="Belum dibaca" count={counts.unread} icon="dot" />
          <TabButton active={tab === "read"} onClick={() => setTab("read")} label="Sudah dibaca" count={counts.read} icon="check" />
        </div>

        {counts.unread > 0 && (
          <button
            onClick={markAllRead}
            className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded-lg border"
            style={{ borderColor: "var(--border)", color: "var(--ink)", background: "var(--surface)" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--sage)" strokeWidth="2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            Tandai semua dibaca
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 gap-4">
          <SpiderThread />
          <EmptyHeart />
          <p className="text-sm" style={{ color: "var(--ink-soft)" }}>
            {tab === "unread" ? "Tidak ada notifikasi belum dibaca" : tab === "read" ? "Belum ada notifikasi yang dibaca" : "Belum ada notifikasi"}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((n, idx) => {
            const s = TYPE_STYLE[inferType(n.title)] || TYPE_STYLE.pengingat;
            return (
              <button
                key={n.id}
                onClick={() => handleOpen(n)}
                className="notif-card w-full text-left flex items-center gap-4 rounded-2xl border p-4 hover:shadow-md"
                style={{ borderColor: "var(--border)", background: "var(--surface)", animationDelay: `${idx * 60}ms` }}
              >
                <span className={`w-2 h-2 rounded-full flex-shrink-0 ${!n.is_read ? "notif-dot-unread" : ""}`} style={{ background: n.is_read ? "transparent" : "var(--peach)" }} />
                <NotifIcon type={inferType(n.title)} />

                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-semibold" style={{ color: "var(--ink)" }}>{n.title}</h3>
                  <p className="text-sm mt-0.5" style={{ color: "var(--ink-soft)" }}>{n.message}</p>
                  <p className="text-xs flex items-center gap-1 mt-1" style={{ color: "var(--ink-soft)" }}>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    {timeAgo(n.created_at)}
                  </p>
                </div>

                <span className="text-xs px-3 py-1 rounded-full flex-shrink-0" style={{ background: s.badgeBg, color: s.badgeText }}>
                  {s.badgeLabel}
                </span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--ink-soft)" strokeWidth="2" className="flex-shrink-0">
                  <polyline points="9 6 15 12 9 18" />
                </svg>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function TabButton({ active, onClick, label, count, icon }) {
  const icons = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    dot: <circle cx="12" cy="12" r="9" />,
    check: <polyline points="20 6 9 17 4 12" />,
  };
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded-lg transition-colors"
      style={{ background: active ? "var(--sage-soft)" : "transparent", color: active ? "var(--sage)" : "var(--ink-soft)" }}
    >
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">{icons[icon]}</svg>
      {label}
      <span
        className="text-xs w-5 h-5 rounded-full flex items-center justify-center"
        style={{ background: active ? "var(--sage)" : "var(--border)", color: active ? "var(--surface)" : "var(--ink-soft)" }}
      >
        {count}
      </span>
    </button>
  );
}