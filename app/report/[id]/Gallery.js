"use client";

import { useState } from "react";

export default function Gallery({ images, title }) {
  const [active, setActive] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="w-full h-64 rounded-lg mb-4 flex items-center justify-center" style={{ background: "var(--sage-soft)", color: "var(--ink-soft)" }}>
        Tidak ada foto
      </div>
    );
  }

  return (
    <div className="mb-4">
      <img src={images[active]} alt={title} className="w-full h-64 object-cover rounded-lg border" style={{ borderColor: "var(--border)" }} />
      {images.length > 1 && (
        <div className="flex gap-2 mt-2">
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="w-16 h-16 rounded overflow-hidden border-2"
              style={{ borderColor: i === active ? "var(--sage)" : "var(--border)" }}
            >
              <img src={src} alt={`${title} ${i + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}