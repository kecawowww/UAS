export default function Loading() {
  return (
    <main className="p-6 max-w-2xl mx-auto w-full animate-pulse">
      <div className="w-full h-64 rounded-lg mb-4" style={{ background: "var(--sage-soft)" }} />
      <div className="h-4 w-20 rounded mb-3" style={{ background: "var(--sage-soft)" }} />
      <div className="h-6 w-2/3 rounded mb-2" style={{ background: "var(--sage-soft)" }} />
      <div className="h-4 w-1/2 rounded mb-4" style={{ background: "var(--sage-soft)" }} />
      <div className="h-20 w-full rounded" style={{ background: "var(--sage-soft)" }} />
    </main>
  );
}