export default function Logo({ className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg width="26" height="26" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M9 3L23 17L17 23L3 9V3H9Z"
          stroke="var(--sage)"
          strokeWidth="2"
          strokeLinejoin="round"
          fill="var(--sage-soft)"
        />
        <circle cx="7.5" cy="7.5" r="1.6" fill="var(--clay)" />
      </svg>
      <span className="font-display text-lg font-semibold tracking-tight" style={{ color: "var(--ink)" }}>
        temu<span style={{ color: "var(--clay)" }}>.in</span>
      </span>
    </span>
  );
}