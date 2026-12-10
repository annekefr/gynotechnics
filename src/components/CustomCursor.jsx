import { useEffect, useRef, useState } from "react";

const sparkles = ["✦", "✧", "✶", "✳"];

export default function CustomCursor() {
  const flowerRef = useRef(null);
  const trailRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return;

    setEnabled(true);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lastSparkle = 0;

    function handlePointerMove(event) {
      const flower = flowerRef.current;
      if (!flower) return;

      flower.style.left = `${event.clientX}px`;
      flower.style.top = `${event.clientY}px`;

      if (reduceMotion || !trailRef.current || performance.now() - lastSparkle < 45) return;
      lastSparkle = performance.now();

      const sparkle = document.createElement("span");
      sparkle.className = "cursor-sparkle";
      sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
      sparkle.style.left = `${event.clientX + (Math.random() - 0.5) * 20}px`;
      sparkle.style.top = `${event.clientY + (Math.random() - 0.5) * 20}px`;
      trailRef.current.appendChild(sparkle);
      sparkle.addEventListener("animationend", () => sparkle.remove(), { once: true });
    }

    function handlePointerLeave() {
      if (flowerRef.current) flowerRef.current.style.opacity = "0";
    }

    function handlePointerEnter() {
      if (flowerRef.current) flowerRef.current.style.opacity = "1";
    }

    window.addEventListener("pointermove", handlePointerMove);
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);
    document.documentElement.addEventListener("pointerenter", handlePointerEnter);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
      document.documentElement.removeEventListener("pointerenter", handlePointerEnter);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div className="cursor-sparkle-trail" ref={trailRef} aria-hidden="true" />
      <svg
        className="flower-cursor"
        ref={flowerRef}
        viewBox="0 0 48 48"
        aria-hidden="true"
      >
        <g className="flower-cursor__bloom">
          <ellipse cx="24" cy="12" rx="6.2" ry="9" />
          <ellipse cx="24" cy="12" rx="6.2" ry="9" transform="rotate(72 24 24)" />
          <ellipse cx="24" cy="12" rx="6.2" ry="9" transform="rotate(144 24 24)" />
          <ellipse cx="24" cy="12" rx="6.2" ry="9" transform="rotate(216 24 24)" />
          <ellipse cx="24" cy="12" rx="6.2" ry="9" transform="rotate(288 24 24)" />
        </g>
        <circle className="flower-cursor__center" cx="24" cy="24" r="5" />
      </svg>
    </>
  );
}
