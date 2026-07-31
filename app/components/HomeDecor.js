export function StarSparkle({ className = "" }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="var(--peach)">
      <path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" />
    </svg>
  );
}

export function CloudSoft({ className = "" }) {
  return (
    <svg className={className} width="140" height="70" viewBox="0 0 140 70" fill="none">
      <ellipse cx="45" cy="42" rx="38" ry="22" fill="var(--sage-soft)" opacity="0.5" />
      <ellipse cx="85" cy="34" rx="30" ry="18" fill="var(--sage-soft)" opacity="0.45" />
      <ellipse cx="110" cy="46" rx="26" ry="16" fill="var(--sage-soft)" opacity="0.4" />
    </svg>
  );
}

export function RibbonTag({ className = "" }) {
  return (
    <svg className={className} width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--peach)" strokeWidth="1.6">
      <path d="M20.6 12.3L12 20.9a2 2 0 01-2.8 0l-7.1-7.1a2 2 0 010-2.8L10.7 2.4A2 2 0 0112.1 2H19a1 1 0 011 1v6.9a2 2 0 01-.4 1.4z" />
      <circle cx="15.5" cy="7.5" r="1.5" fill="var(--peach)" />
    </svg>
  );
}

export function HandHeart({ className = "" }) {
  return (
    <svg className={className} width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="var(--sage)" strokeWidth="1.5">
      <path d="M12 21s-6.5-4.4-9.3-8.8C1 9.4 2 6 5 5.2c2-.5 3.7.5 4.5 2 .8-1.5 2.5-2.5 4.5-2C17 6 18 9.4 16.3 12.2 13.5 16.6 12 21 12 21z" fill="var(--peach-soft)" opacity="0.7" />
      <path d="M4 15c2 3 5 5.5 8 7" opacity="0.5" />
    </svg>
  );
}

export function OrbitDots({ className = "" }) {
  return (
    <svg className={className} width="100" height="100" viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="40" stroke="var(--border)" strokeWidth="1" strokeDasharray="4 6" opacity="0.6" />
      <circle cx="50" cy="10" r="4" fill="var(--sage)" opacity="0.6" />
      <circle cx="90" cy="50" r="3" fill="var(--peach)" opacity="0.6" />
      <circle cx="50" cy="90" r="3.5" fill="var(--clay)" opacity="0.5" />
    </svg>
  );
}

export function WaveDivider({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none">
      <path d="M0 40c240-40 480 40 720 20s480-40 720 0v20H0z" fill="var(--sage-soft)" opacity="0.5" />
    </svg>
  );
}

export function BellRing({ className = "" }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 8a6 6 0 0112 0c0 7 3 9 3 9H3s3-2 3-9z" />
      <path d="M10.3 21a1.94 1.94 0 003.4 0" />
    </svg>
  );
}