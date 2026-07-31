"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";

const LINKS = [
  { href: "/report/new", label: "Lapor", icon: "send" },
  { href: "/claims", label: "Klaim Saya", icon: "shield" },
  { href: "/notification", label: "Notifikasi", badgeKey: "notif", icon: "bell" },
];

function NavIcon({ name, active }) {
  const stroke = active ? "var(--surface)" : "var(--sage)";
  const icons = {
    send: <><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></>,
    bell: <><path d="M6 8a6 6 0 0112 0c0 7 3 9 3 9H3s3-2 3-9z" /><path d="M10.3 21a1.94 1.94 0 003.4 0" /></>,
  };
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
      {icons[name]}
    </svg>
  );
}

export default function Navbar({ user, notifCount = 0, isDark = false }) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();
  const [dark, setDark] = useState(isDark);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("temuin-theme", next ? "dark" : "light");
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  const initial = (user?.full_name || user?.email || "U").charAt(0).toUpperCase();

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur"
      style={{ borderColor: "var(--border)", background: "color-mix(in srgb, var(--surface) 88%, transparent)" }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 px-6 py-3.5">
        <Link href="/" className="nav-logo flex items-center gap-2 flex-shrink-0">
          <svg className="nav-logo-tag" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--sage)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.6 12.3L12 20.9a2 2 0 01-2.8 0l-7.1-7.1a2 2 0 010-2.8L10.7 2.4A2 2 0 0112.1 2H19a1 1 0 011 1v6.9a2 2 0 01-.4 1.4z" />
            <circle cx="15.5" cy="7.5" r="1.5" fill="var(--sage)" />
          </svg>
          <span className="font-display text-xl font-bold" style={{ color: "var(--ink)" }}>
            temu<span style={{ color: "var(--peach)" }}>.in</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-3">
          {LINKS.map((l) => {
            const active = pathname === l.href || pathname?.startsWith(l.href + "/");
            return (
              <Link
                key={l.href}
                href={l.href}
                className="nav-pill inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full border"
                style={{
                  color: active ? "var(--surface)" : "var(--ink)",
                  background: active ? "var(--sage)" : "var(--bg)",
                  borderColor: active ? "var(--sage)" : "var(--border)",
                }}
              >
                <NavIcon name={l.icon} active={active} />
                {l.label}
                {l.badgeKey === "notif" && notifCount > 0 && (
                  <span
                    className="inline-flex items-center justify-center text-[10px] w-4 h-4 rounded-full text-white flex-shrink-0"
                    style={{ background: active ? "var(--surface)" : "#D9724F", color: active ? "#D9724F" : "white" }}
                  >
                    {notifCount > 9 ? "9+" : notifCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 flex-shrink-0">
          <button
            onClick={() => setMobileNavOpen((v) => !v)}
            className="md:hidden w-9 h-9 rounded-full flex items-center justify-center border relative"
            style={{ borderColor: "var(--border)", background: "var(--bg)" }}
            aria-label="Buka menu"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round">
              {mobileNavOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
            {notifCount > 0 && !mobileNavOpen && (
              <span
                className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[10px] flex items-center justify-center text-white"
                style={{ background: "#D9724F" }}
              >
                {notifCount > 9 ? "9+" : notifCount}
              </span>
            )}
          </button>

          <button
            onClick={toggleTheme}
            className="theme-toggle w-9 h-9 rounded-full flex items-center justify-center border"
            style={{ borderColor: "var(--border)", background: "var(--bg)" }}
            aria-label="Ganti tema"
          >
            {dark ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="2">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.2" y1="4.2" x2="5.6" y2="5.6" />
                <line x1="18.4" y1="18.4" x2="19.8" y2="19.8" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.2" y1="19.8" x2="5.6" y2="18.4" />
                <line x1="18.4" y1="5.6" x2="19.8" y2="4.2" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="2">
                <path d="M21 12.8A9 9 0 1111.2 3 7 7 0 0021 12.8z" />
              </svg>
            )}
          </button>

          <div className="relative">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="avatar-ring flex items-center gap-2 rounded-full pl-1 pr-2 py-1"
              style={{ background: "var(--bg)" }}
            >
              <span
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold text-white flex-shrink-0"
                style={{ background: "var(--sage)" }}
              >
                {initial}
              </span>
              <span className="hidden sm:inline text-sm font-medium" style={{ color: "var(--ink)" }}>
                {user?.full_name || "Pengguna"}
              </span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--ink-soft)" strokeWidth="2">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {menuOpen && (
              <div
                className="absolute right-0 mt-2 w-48 rounded-xl border shadow-lg overflow-hidden z-50"
                style={{ borderColor: "var(--border)", background: "var(--surface)" }}
              >
                <Link href="/profile" className="block px-4 py-2.5 text-sm hover:bg-[var(--bg)]" style={{ color: "var(--ink)" }} onClick={() => setMenuOpen(false)}>
                  Profil Saya
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2.5 text-sm border-t"
                  style={{ color: "#B0555F", borderColor: "var(--border)" }}
                >
                  Keluar
                </button>
              </div>
            )}
          </div>

          <button
            onClick={handleLogout}
            className="hidden lg:inline-flex items-center gap-1.5 text-sm px-4 py-2 rounded-lg border"
            style={{ borderColor: "#D9724F", color: "#D9724F" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Keluar
          </button>
        </div>
      </div>

      {mobileNavOpen && (
        <div
          className="md:hidden border-t px-6 py-4 flex flex-col gap-2"
          style={{ borderColor: "var(--border)", background: "var(--surface)" }}
        >
          {LINKS.map((l) => {
            const active = pathname === l.href || pathname?.startsWith(l.href + "/");
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMobileNavOpen(false)}
                className="nav-pill flex items-center justify-between gap-2 text-sm font-medium px-4 py-3 rounded-xl border"
                style={{
                  color: active ? "var(--surface)" : "var(--ink)",
                  background: active ? "var(--sage)" : "var(--bg)",
                  borderColor: active ? "var(--sage)" : "var(--border)",
                }}
              >
                <span className="flex items-center gap-2">
                  <NavIcon name={l.icon} active={active} />
                  {l.label}
                </span>
                {l.badgeKey === "notif" && notifCount > 0 && (
                  <span
                    className="inline-flex items-center justify-center text-[10px] w-5 h-5 rounded-full text-white flex-shrink-0"
                    style={{ background: active ? "var(--surface)" : "#D9724F", color: active ? "#D9724F" : "white" }}
                  >
                    {notifCount > 9 ? "9+" : notifCount}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}