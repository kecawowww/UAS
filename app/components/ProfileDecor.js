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
    <svg className={className} width="120" height="180" viewBox="0 0 120 180" fill="none">
      <path d="M10 170c-4-30 6-60 30-78-2 26-4 52-30 78z" fill="var(--sage-soft)" stroke="var(--sage)" strokeWidth="1" opacity="0.6" />
      <path d="M6 150c-6-24 2-46 22-60 0 20-2 40-22 60z" fill="var(--sage-soft)" stroke="var(--sage)" strokeWidth="1" opacity="0.5" />
      <path d="M4 128c-4-16 2-30 16-40 0 14-2 28-16 40z" fill="var(--sage-soft)" stroke="var(--sage)" strokeWidth="1" opacity="0.4" />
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
    <svg className={className} width="220" height="60" viewBox="0 0 220 60" fill="none">
      <ellipse cx="14" cy="46" rx="8" ry="11" fill="var(--sage-soft)" opacity="0.6" />
      <ellipse cx="42" cy="26" rx="8" ry="11" fill="var(--sage-soft)" opacity="0.55" />
      <ellipse cx="72" cy="42" rx="8" ry="11" fill="var(--sage-soft)" opacity="0.5" />
      <ellipse cx="102" cy="22" rx="8" ry="11" fill="var(--sage-soft)" opacity="0.45" />
      <ellipse cx="132" cy="40" rx="8" ry="11" fill="var(--sage-soft)" opacity="0.4" />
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

export function HeartOutline({ className = "" }) {
  return (
    <svg className={className} width="22" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--clay)" strokeWidth="1.6" opacity="0.6">
      <path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.6l-1-1a5.5 5.5 0 00-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 000-7.8z" />
    </svg>
  );
}