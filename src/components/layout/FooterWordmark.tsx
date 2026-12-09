"use client";

import { useEffect, useRef, useState } from "react";

/** Giant "Suika Studio" sized to span the full footer width (measured at 100px, then scaled). */
export function FullWidthWordmark({ text }: { text: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const [fontSizePx, setFontSizePx] = useState<number | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const measure = measureRef.current;
    if (!container || !measure) return;

    const updateSize = () => {
      const containerWidth = container.clientWidth;
      const baseWidth = measure.getBoundingClientRect().width;
      if (containerWidth > 0 && baseWidth > 0) {
        // Measure span uses 100px base font-size; 0.988 safety factor prevents right-edge glyph clipping on 'o'
        const calculated = (containerWidth / baseWidth) * 100 * 0.988;
        setFontSizePx(calculated);
      }
    };

    updateSize();

    const observer = new ResizeObserver(updateSize);
    observer.observe(container);
    return () => observer.disconnect();
  }, [text]);

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-x-clip select-none"
    >
      {/* Hidden 100px reference span clipped within container bounds to prevent mobile horizontal overflow */}
      <div
        aria-hidden="true"
        className="pointer-events-none invisible absolute inset-0 overflow-hidden"
      >
        <span
          ref={measureRef}
          style={{ fontSize: "100px" }}
          className="inline-block whitespace-nowrap font-bold tracking-tighter leading-none"
        >
          {text}
        </span>
      </div>

      {/* Visible Full-Width Monumental Display Text */}
      <div
        style={fontSizePx ? { fontSize: `${fontSizePx}px` } : undefined}
        className={`w-full whitespace-nowrap font-bold tracking-tighter leading-[0.82] text-fg ${
          fontSizePx ? "" : "text-[13.8vw]"
        }`}
      >
        {text}
      </div>
    </div>
  );
}
