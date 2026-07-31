export default function Loading() {
  return (
    <main className="p-6 max-w-2xl mx-auto w-full animate-pulse">
      <div className="h-6 w-40 rounded mb-6" style={{ background: "var(--sage-soft)" }} />
      <div className="h-24 w-full rounded-lg mb-3" style={{ background: "var(--sage-soft)" }} />
      <div className="h-24 w-full rounded-lg mb-3" style={{ background: "var(--sage-soft)" }} />
      <div className="h-24 w-full rounded-lg" style={{ background: "var(--sage-soft)" }} />
    </main>
  );
}