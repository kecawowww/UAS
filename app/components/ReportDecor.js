export function BackpackIcon({ className = "" }) {
  return (
    <svg className={className} width="120" height="140" viewBox="0 0 120 140" fill="none">
      <rect x="25" y="45" width="70" height="75" rx="18" fill="var(--sage-soft)" stroke="var(--sage)" strokeWidth="1.5" />
      <path d="M40 45v-8a20 20 0 0140-8 20 20 0 0140 8v8" stroke="var(--sage)" strokeWidth="1.5" fill="none" />
      <rect x="45" y="60" width="30" height="18" rx="4" fill="var(--surface)" stroke="var(--sage)" strokeWidth="1.2" />
      <line x1="60" y1="45" x2="60" y2="120" stroke="var(--sage)" strokeWidth="1" opacity="0.4" />
    </svg>
  );
}

export function WalletIcon({ className = "" }) {
  return (
    <svg className={className} width="110" height="90" viewBox="0 0 110 90" fill="none">
      <rect x="10" y="20" width="90" height="60" rx="10" fill="var(--peach-soft)" stroke="var(--peach)" strokeWidth="1.5" />
      <rect x="10" y="20" width="90" height="22" rx="10" fill="var(--peach)" opacity="0.25" />
      <circle cx="85" cy="52" r="7" fill="var(--surface)" stroke="var(--peach)" strokeWidth="1.2" />
    </svg>
  );
}

export function MagnifierBig({ className = "" }) {
  return (
    <svg className={className} width="90" height="90" viewBox="0 0 24 24" fill="none" stroke="var(--clay)" strokeWidth="1.5" opacity="0.85">
      <circle cx="10" cy="10" r="7" fill="var(--surface)" />
      <circle cx="10" cy="10" r="7" />
      <line x1="15" y1="15" x2="21" y2="21" strokeLinecap="round" />
    </svg>
  );
}

export function LeafBranch({ className = "" }) {
  return (
    <svg className={className} width="140" height="220" viewBox="0 0 140 220" fill="none">
      <path d="M20 210c-6-50 4-100 40-130" stroke="var(--sage)" strokeWidth="2" opacity="0.6" />
      <ellipse cx="45" cy="150" rx="26" ry="16" fill="var(--sage-soft)" stroke="var(--sage)" strokeWidth="1" transform="rotate(-30 45 150)" />
      <ellipse cx="30" cy="110" rx="22" ry="14" fill="var(--sage-soft)" stroke="var(--sage)" strokeWidth="1" transform="rotate(-20 30 110)" />
      <ellipse cx="55" cy="80" rx="20" ry="13" fill="var(--sage-soft)" stroke="var(--sage)" strokeWidth="1" transform="rotate(-45 55 80)" />
    </svg>
  );
}

export function PaperPlaneCircle({ className = "" }) {
  return (
    <div className={className} style={{ width: 56, height: 56, borderRadius: "9999px", background: "var(--sage-soft)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--sage)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="22" y1="2" x2="11" y2="13" />
        <polygon points="22 2 15 22 11 13 2 9 22 2" />
      </svg>
    </div>
  );
}

export function SparkleDot({ className = "" }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 24 24" fill="var(--peach)" opacity="0.6">
      <path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" />
    </svg>
  );
}

export function DashedCircle({ className = "" }) {
  return (
    <svg className={className} width="90" height="90" viewBox="0 0 90 90" fill="none">
      <circle cx="45" cy="45" r="42" stroke="var(--peach)" strokeWidth="1.5" strokeDasharray="6 6" opacity="0.5" />
    </svg>
  );
}

export function BoxHeartSmall({ className = "" }) {
  return (
    <svg className={className} width="60" height="60" viewBox="0 0 80 80" fill="none">
      <path d="M14 34l26-10 26 10-26 10-26-10z" fill="var(--peach-soft)" stroke="var(--peach)" strokeWidth="1.2" />
      <path d="M14 34v22l26 10 26-10V34" fill="var(--peach-soft)" stroke="var(--peach)" strokeWidth="1.2" opacity="0.8" />
      <path d="M36 12c-4-6-14-3-13 4 1 6 13 12 13 12s12-6 13-12c1-7-9-10-13-4z" fill="#F3B0BE" stroke="#D98098" strokeWidth="1" />
    </svg>
  );
}
export function CompassFloat({ className = "" }) {
  return (
    <svg className={className} width="70" height="70" viewBox="0 0 24 24" fill="none" stroke="var(--clay)" strokeWidth="1.5">
      <circle cx="12" cy="12" r="9" fill="var(--surface)" />
      <circle cx="12" cy="12" r="9" />
      <polygon points="12 7 14 12 12 17 10 12" fill="var(--peach)" opacity="0.7" stroke="var(--peach)" />
    </svg>
  );
}
