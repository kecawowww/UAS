"use client";

import { useState } from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import NotificationBell from "./NotificationBell";

export default function NavMenu({ isLoggedIn, userId, fullName, avatarUrl, unreadCount }) {
  const [open, setOpen] = useState(false);

  const links = isLoggedIn
    ? [
        { href: "/report/new", label: "Lapor" },
        { href: "/my-claims", label: "Klaim Saya" },
        { href: "/notifications", label: "Notifikasi" },
        { href: "/profile", label: fullName || "Profil" },
        { href: "/about", label: "Tentang" },
      ]
    : [
        { href: "/login", label: "Masuk" },
        { href: "/register", label: "Daftar" },
        { href: "/about", label: "Tentang" },
      ];

  return (
    <>
      <div className="hidden md:flex items-center gap-5 text-sm" style={{ color: "var(--ink)" }}>
        {isLoggedIn ? (
          <>
            <Link href="/report/new" className="hover:opacity-70">Lapor</Link>
            <Link href="/my-claims" className="hover:opacity-70">Klaim Saya</Link>
            <NotificationBell userId={userId} initialUnread={unreadCount} />
            <Link href="/profile" className="flex items-center gap-2 hover:opacity-70">
              {avatarUrl ? (
                <img src={avatarUrl} alt={fullName || "Profil"} className="w-7 h-7 rounded-full object-cover border" style={{ borderColor: "var(--border)" }} />
              ) : (
                <span className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium" style={{ background: "var(--sage-soft)", color: "var(--sage)" }}>
                  {(fullName || "U").charAt(0).toUpperCase()}
                </span>
              )}
              <span>{fullName || "Profil"}</span>
            </Link>
            <ThemeToggle />
            <form action="/auth/logout" method="POST">
              <button type="submit" className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border hover:opacity-70" style={{ borderColor: "var(--clay)", color: "var(--clay)" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                Keluar
              </button>
            </form>
          </>
        ) : (
          <>
            <Link href="/about" className="hover:opacity-70">Tentang</Link>
            <Link href="/login" className="hover:opacity-70">Masuk</Link>
            <Link href="/register" className="hover:opacity-70">Daftar</Link>
            <ThemeToggle />
          </>
        )}
      </div>

      <div className="flex md:hidden items-center gap-3">
        <ThemeToggle />
        <button
          onClick={() => setOpen(!open)}
          aria-label="Buka menu"
          className="w-8 h-8 flex items-center justify-center rounded-full border"
          style={{ borderColor: "var(--border)", color: "var(--ink)" }}
        >
          {open ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
          )}
        </button>
      </div>

      {open && (
        <div className="md:hidden absolute top-full left-0 right-0 border-t px-6 py-4 flex flex-col gap-3 text-sm" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-1" style={{ color: "var(--ink)" }}>
              {l.label}
            </Link>
          ))}
          {isLoggedIn && (
            <form action="/auth/logout" method="POST">
              <button type="submit" className="py-1 text-left" style={{ color: "var(--clay)" }}>Keluar</button>
            </form>
          )}
        </div>
      )}
    </>
  );
}