"use client";

export default function ConfirmModal({ open, title, message, confirmLabel = "Ya, lanjutkan", cancelLabel = "Batal", onConfirm, onCancel, danger = false }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9997] flex items-center justify-center px-4" style={{ background: "rgba(0,0,0,0.4)" }}>
      <div className="w-full max-w-sm rounded-lg p-5 border" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
        <h2 className="font-display text-lg font-semibold mb-1" style={{ color: "var(--ink)" }}>{title}</h2>
        <p className="text-sm mb-5" style={{ color: "var(--ink-soft)" }}>{message}</p>
        <div className="flex justify-end gap-2">
          <button onClick={onCancel} className="px-4 py-2 rounded text-sm border" style={{ borderColor: "var(--border)", color: "var(--ink)" }}>
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded text-sm text-white"
            style={{ background: danger ? "var(--clay)" : "var(--sage)" }}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}