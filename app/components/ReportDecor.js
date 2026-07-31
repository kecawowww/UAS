export function BackpackIcon({ className = "" }) {
  return (
    <svg className={className} width="70" height="80" viewBox="0 0 70 80" fill="none">
      <rect x="14" y="24" width="42" height="46" rx="10" fill="var(--sage-soft)" stroke="var(--sage)" strokeWidth="1.5" opacity="0.75" />
      <path d="M24 24v-6a11 11 0 0122 0v6" stroke="var(--sage)" strokeWidth="1.5" opacity="0.6" fill="none" />
      <rect x="27" y="34" width="16" height="12" rx="3" fill="var(--surface)" stroke="var(--sage)" strokeWidth="1.2" opacity="0.7" />
      <line x1="14" y1="46" x2="56" y2="46" stroke="var(--sage)" strokeWidth="1.2" opacity="0.4" />
    </svg>
  );
}

export function WalletIcon({ className = "" }) {
  return (
    <svg className={className} width="80" height="60" viewBox="0 0 80 60" fill="none">
      <rect x="6" y="10" width="68" height="42" rx="8" fill="var(--peach-soft)" stroke="var(--peach)" strokeWidth="1.5" opacity="0.75" />
      <path d="M6 26h68" stroke="var(--peach)" strokeWidth="1.2" opacity="0.5" />
      <circle cx="58" cy="34" r="6" fill="var(--surface)" stroke="var(--peach)" strokeWidth="1.2" opacity="0.8" />
    </svg>
  );
}

export function MagnifierBig({ className = "" }) {
  return (
    <svg className={className} width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="var(--sage)" strokeWidth="1.5" opacity="0.55">
      <circle cx="10" cy="10" r="7" />
      <line x1="15.5" y1="15.5" x2="21" y2="21" strokeLinecap="round" />
    </svg>
  );
}

export function LeafBranch({ className = "" }) {
  return (
    <svg className={className} width="90" height="120" viewBox="0 0 90 120" fill="none">
      <path d="M45 10c-20 6-32 26-30 46 2 20 18 34 30 34s28-14 30-34c2-20-10-40-30-46z" fill="var(--sage-soft)" stroke="var(--sage)" strokeWidth="1.2" opacity="0.5" />
      <line x1="45" y1="20" x2="45" y2="90" stroke="var(--sage)" strokeWidth="1" opacity="0.4" />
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

export function DashedCircle({ className = "" }) {
  return (
    <svg className={className} width="60" height="60" viewBox="0 0 60 60" fill="none">
      <circle cx="30" cy="30" r="26" stroke="var(--sage)" strokeWidth="1.5" strokeDasharray="4 5" opacity="0.5" />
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

export function CompassFloat({ className = "" }) {
  return (
    <svg className={className} width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="var(--peach)" strokeWidth="1.5" opacity="0.55">
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.2 7.8 14 14 7.8 16.2 10 10 16.2 7.8" />
    </svg>
  );
}