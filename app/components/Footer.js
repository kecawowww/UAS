export default function Footer() {
  return (
    <footer
      className="border-t mt-auto px-6 py-6"
      style={{ borderColor: "var(--border)", background: "var(--surface)" }}
    >
      <div className="flex flex-col items-center gap-2">
        <a href="/about" className="text-xs underline" style={{ color: "var(--ink-soft)" }}>Tentang &amp; FAQ</a>
        <p className="font-mono text-xs" style={{ color: "var(--ink-soft)" }}>
          &copy; {new Date().getFullYear()} temu.in
        </p>
      </div>
    </footer>
  );
}