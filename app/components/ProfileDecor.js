export function LeafCluster({ className = "" }) {
  return (
    <svg className={className} width="90" height="90" viewBox="0 0 90 90" fill="none">
      <path d="M70 10c10 8 12 24 4 34-8-10-14-24-4-34z" fill="var(--sage-soft)" stroke="var(--sage)" strokeWidth="1" opacity="0.7" />
      <path d="M78 28c8 10 6 26-4 32-6-12-8-24 4-32z" fill="var(--sage-soft)" stroke="var(--sage)" strokeWidth="1" opacity="0.6" />
      <path d="M60 4c8 6 10 18 2 26-6-8-10-18-2-26z" fill="var(--sage-soft)" stroke="var(--sage)" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}

export function LeafClusterBottomLeft({ className = "" }) {
  return (
    <svg className={className} width="90" height="90" viewBox="0 0 90 90" fill="none" style={{ transform: "scaleX(-1)" }}>
      <path d="M70 10c10 8 12 24 4 34-8-10-14-24-4-34z" fill="var(--sage-soft)" stroke="var(--sage)" strokeWidth="1" opacity="0.7" />
      <path d="M78 28c8 10 6 26-4 32-6-12-8-24 4-32z" fill="var(--sage-soft)" stroke="var(--sage)" strokeWidth="1" opacity="0.6" />
      <path d="M60 4c8 6 10 18 2 26-6-8-10-18-2-26z" fill="var(--sage-soft)" stroke="var(--sage)" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}

export function FootprintDuo({ className = "" }) {
  return (
    <svg className={className} width="44" height="70" viewBox="0 0 44 70" fill="none">
      <ellipse cx="10" cy="12" rx="7" ry="10" fill="var(--sage-soft)" opacity="0.8" />
      <ellipse cx="34" cy="42" rx="7" ry="10" fill="var(--sage-soft)" opacity="0.6" />
      <ellipse cx="6" cy="0" rx="2" ry="3" fill="var(--sage-soft)" opacity="0.5" />
    </svg>
  );
}

export function FootprintTrail({ className = "" }) {
  return (
    <svg className={className} width="120" height="50" viewBox="0 0 120 50" fill="none">
      <ellipse cx="8" cy="30" rx="6" ry="9" fill="var(--sage-soft)" opacity="0.7" transform="rotate(-15 8 30)" />
      <ellipse cx="30" cy="14" rx="6" ry="9" fill="var(--sage-soft)" opacity="0.6" transform="rotate(15 30 14)" />
      <ellipse cx="55" cy="30" rx="6" ry="9" fill="var(--sage-soft)" opacity="0.5" transform="rotate(-15 55 30)" />
      <ellipse cx="78" cy="14" rx="6" ry="9" fill="var(--sage-soft)" opacity="0.4" transform="rotate(15 78 14)" />
      <ellipse cx="102" cy="30" rx="6" ry="9" fill="var(--sage-soft)" opacity="0.3" transform="rotate(-15 102 30)" />
    </svg>
  );
}

export function FloatingMagnifier({ className = "" }) {
  return (
    <svg className={className} width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="var(--peach)" strokeWidth="1.5" opacity="0.55">
      <circle cx="10" cy="10" r="6.5" />
      <line x1="15" y1="15" x2="21" y2="21" strokeLinecap="round" />
    </svg>
  );
}

export function BoxHeart({ className = "" }) {
  return (
    <svg className={className} width="80" height="80" viewBox="0 0 80 80" fill="none">
      <path d="M14 34l26-10 26 10-26 10-26-10z" fill="var(--peach-soft)" stroke="var(--peach)" strokeWidth="1.2" />
      <path d="M14 34v22l26 10 26-10V34" fill="var(--peach-soft)" stroke="var(--peach)" strokeWidth="1.2" opacity="0.8" />
      <path d="M40 24l0 42" stroke="var(--peach)" strokeWidth="1" opacity="0.5" />
      <path d="M36 12c-4-6-14-3-13 4 1 6 13 12 13 12s12-6 13-12c1-7-9-10-13-4z" fill="#F3B0BE" stroke="#D98098" strokeWidth="1" />
    </svg>
  );
}

export function BoxHeartSmall({ className = "" }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="#F3B0BE" stroke="#D98098" strokeWidth="1.2">
      <path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.6l-1-1a5.5 5.5 0 00-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 000-7.8z" />
    </svg>
  );
}

export function HeartOutline({ className = "" }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--peach)" strokeWidth="1.8">
      <path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.6l-1-1a5.5 5.5 0 00-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 000-7.8z" />
    </svg>
  );
}

export function LocationPinBig({ className = "" }) {
  return (
    <svg className={className} width="70" height="90" viewBox="0 0 70 90" fill="none">
      <path
        d="M35 5C18 5 5 18 5 35c0 24 30 50 30 50s30-26 30-50C65 18 52 5 35 5z"
        fill="var(--sage-soft)"
        stroke="var(--sage)"
        strokeWidth="1.5"
        opacity="0.6"
      />
      <circle cx="35" cy="35" r="10" fill="var(--surface)" stroke="var(--sage)" strokeWidth="1.5" opacity="0.8" />
    </svg>
  );
}

export function PaperPlane({ className = "" }) {
  return (
    <svg className={className} width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="var(--peach)" strokeWidth="1.5" opacity="0.7">
      <line x1="22" y1="2" x2="11" y2="13" strokeLinecap="round" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

export function PaperPlaneCircle({ className = "" }) {
  return (
    <div className={className} style={{ width: 56, height: 56, borderRadius: "9999px", background: "var(--peach-soft)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--peach)" strokeWidth="2">
        <line x1="22" y1="2" x2="11" y2="13" strokeLinecap="round" />
        <polygon points="22 2 15 22 11 13 2 9 22 2" />
      </svg>
    </div>
  );
}

export function SparkleDot({ className = "" }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="var(--gold)">
      <path d="M8 0l1.8 5.2L16 8l-6.2 2.8L8 16l-1.8-5.2L0 8l6.2-2.8z" />
    </svg>
  );
}