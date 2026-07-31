"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    document.body.classList.add("has-custom-cursor");
    const dot = dotRef.current;

    function move(e) {
      dot.style.top = e.clientY + "px";
      dot.style.left = e.clientX + "px";
    }

    function onEnter(e) {
      if (e.target.closest("a, button, input, textarea, select, [role='button']")) {
        dot.classList.add("cursor-active");
      }
    }
    function onLeave(e) {
      if (e.target.closest("a, button, input, textarea, select, [role='button']")) {
        dot.classList.remove("cursor-active");
      }
    }

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", onEnter);
    document.addEventListener("mouseout", onLeave);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", onEnter);
      document.removeEventListener("mouseout", onLeave);
    };
  }, []);

  return <div ref={dotRef} className="cursor-dot" style={{ marginLeft: -9, marginTop: -9 }} />;
}