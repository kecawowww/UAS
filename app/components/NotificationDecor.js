export function BellSparkle({ className = "" }) {
  return (
    <div className={`relative inline-flex ${className}`}>
      <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="var(--sage)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 8a6 6 0 0112 0c0 7 3 9 3 9H3s3-2 3-9z" />
        <path d="M10.3 21a1.94 1.94 0 003.4 0" />
      </svg>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--peach)" className="absolute -top-1 -right-1">
        <path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" />
      </svg>
    </div>
  );
}

export function SpiderThread({ className = "", visible = true }) {
  return (
    <div className={`relative flex flex-col items-center ${className}`}>
      <div
        className="w-px"
        style={{
          height: 90,
          background: "var(--border)",
          animation: visible ? "threadGrow 0.9s ease-out forwards" : "none",
          transformOrigin: "top",
        }}
      />
      <svg
        width="34"
        height="34"
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="1.6"
        strokeLinecap="round"
        className="spider-drop"
      >
        <circle cx="12" cy="9" r="3.2" />
        <circle cx="12" cy="14.5" r="4.2" />
        <path d="M8 8L3 6M8 9L2 9M8 11L3 13" />
        <path d="M16 8l5-2M16 9l6 0M16 11l5 2" />
        <path d="M9 15L5 19M9 17L4 21M15 15L19 19M15 17L20 21" />
      </svg>
    </div>
  );
}

export function EmptyHeart({ className = "" }) {
  return (
    <svg className={className} width="30" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--clay)" strokeWidth="1.6">
      <path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.6l-1-1a5.5 5.5 0 00-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 000-7.8z" />
    </svg>
  );
}