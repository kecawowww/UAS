export default function EmptyState({ title, description }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 gap-3">
      <svg width="48" height="48" viewBox="0 0 28 28" fill="none" style={{ opacity: 0.5 }}>
        <path d="M9 3L23 17L17 23L3 9V3H9Z" stroke="var(--ink-soft)" strokeWidth="1.5" strokeLinejoin="round" fill="var(--sage-soft)" />
        <circle cx="7.5" cy="7.5" r="1.4" fill="var(--clay)" />
      </svg>
      <p className="font-display text-lg" style={{ color: "var(--ink)" }}>{title}</p>
      {description && <p className="text-sm max-w-xs" style={{ color: "var(--ink-soft)" }}>{description}</p>}
    </div>
  );
}