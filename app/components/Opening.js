"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";

export default function Opening() {
  const [show, setShow] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem("temuin-opened");
    if (!seen) {
      setShow(true);
      requestAnimationFrame(() => setVisible(true));
      const timer = setTimeout(() => close(), 3200);
      return () => clearTimeout(timer);
    }
  }, []);

  function close() {
    setVisible(false);
    sessionStorage.setItem("temuin-opened", "true");
    setTimeout(() => setShow(false), 500);
  }

  if (!show) return null;

  return (
    <div
      onClick={close}
      className={`fixed inset-0 z-[9998] flex flex-col items-center justify-center gap-6 cursor-pointer transition-opacity duration-500 px-6 text-center ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      style={{
        background: "var(--bg)",
        backgroundImage: "radial-gradient(var(--border) 1px, transparent 1px)",
        backgroundSize: "26px 26px",
      }}
    >
      <div className="opening-tag scale-125">
        <Logo />
      </div>

      <h1
        className="font-display text-2xl md:text-4xl font-semibold max-w-lg leading-snug opening-tagline"
        style={{ color: "var(--ink)" }}
      >
        Titik temu untuk barang hilang dan penemunya.
      </h1>

      <p
        className="font-mono text-xs opening-tagline"
        style={{ color: "var(--ink-soft)", animationDelay: "1.3s" }}
      >
        ketuk untuk masuk
      </p>
    </div>
  );
}