"use client";

import { useEffect, useRef, useState } from "react";

const BASE_FONT_SIZE = 120;
const MIN_FONT_SIZE = 24;
const FONT_STEP = 4;

export default function ConversionValueBox({ label, symbol, value, isActive }) {
  const containerRef = useRef(null);
  const valueRef = useRef(null);
  const [fontSize, setFontSize] = useState(BASE_FONT_SIZE);

  useEffect(() => {
    const container = containerRef.current;
    const valueEl = valueRef.current;
    if (!container || !valueEl) return;

    const adjustFontSize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (width === 0 || height === 0) return;

      let nextSize = BASE_FONT_SIZE;
      valueEl.style.fontSize = `${nextSize}px`;

      while (nextSize > MIN_FONT_SIZE && (valueEl.scrollWidth > width || valueEl.scrollHeight > height)) {
        nextSize = Math.max(nextSize - FONT_STEP, MIN_FONT_SIZE);
        valueEl.style.fontSize = `${nextSize}px`;
      }

      setFontSize(nextSize);
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(adjustFontSize) : null;

    resizeObserver?.observe(container);
    const id = requestAnimationFrame(adjustFontSize);

    return () => {
      resizeObserver?.disconnect();
      cancelAnimationFrame(id);
    };
  }, [value]);

  const containerClasses = isActive
    ? "bg-white text-black border-white/80 shadow-[0_0_0_2px_rgba(255,255,255,0.35)]"
    : "bg-white/10 text-white/70 border-white/15";
  const headingClasses = isActive
    ? "text-black/50"
    : "text-white/50";
  const symbolClasses = isActive ? "text-black/60" : "text-white/60";

  return (
    <div
      className={`rounded-sm px-6 py-4 border transition-all duration-200 ease-out ${containerClasses}`}
    >
      <div
        className={`flex items-center justify-between text-xs font-bold uppercase tracking-[0.24em] ${headingClasses}`}
      >
        <span>{label}</span>
        {symbol ? <span className={`ml-2 ${symbolClasses}`}>{symbol}</span> : null}
      </div>
      <div
        ref={containerRef}
        className="mt-4 h-[140px] w-full flex items-end justify-end font-mono tabular-nums text-right"
      >
        <div
          ref={valueRef}
          className="leading-none whitespace-nowrap overflow-hidden max-w-full text-current"
          style={{ fontSize: `${fontSize}px` }}
        >
          {value === "" ? "0" : value}
        </div>
      </div>
    </div>
  );
}
