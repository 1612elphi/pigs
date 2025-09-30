"use client";

import { useEffect, useRef, useState } from "react";

const BASE_FONT_SIZE = 140;
const MIN_FONT_SIZE = 28;
const FONT_STEP = 6;

export default function EntryPanel({ x, helpModeActive, currentHelpText }) {
  const containerRef = useRef(null);
  const valueRef = useRef(null);
  const [fontSize, setFontSize] = useState(BASE_FONT_SIZE);

  useEffect(() => {
    if (helpModeActive) return;

    const valueEl = valueRef.current;
    const containerEl = containerRef.current;
    if (!valueEl || !containerEl) return;

    const adjustFontSize = () => {
      if (!valueRef.current || !containerRef.current) return;

      const el = valueRef.current;
      const wrapper = containerRef.current;
      const parent = wrapper.parentElement;
      const availableWidth = wrapper.clientWidth;
      const availableHeight = parent
        ? Math.max(parent.clientHeight - wrapper.offsetTop, 0)
        : wrapper.clientHeight;

      el.style.fontSize = `${BASE_FONT_SIZE}px`;

      const currentWidth = el.scrollWidth || 1;
      const currentHeight = el.scrollHeight || 1;

      if (currentWidth === 0 || currentHeight === 0) return;

      const widthRatio = availableWidth > 0 ? availableWidth / currentWidth : 1;
      const heightRatio = availableHeight > 0 ? availableHeight / currentHeight : 1;
      const ratio = Math.min(widthRatio, heightRatio, 1);
      const nextSize = Math.max(
        MIN_FONT_SIZE,
        Math.floor(BASE_FONT_SIZE * ratio / FONT_STEP) * FONT_STEP,
      );

      el.style.fontSize = `${nextSize}px`;
      setFontSize(nextSize);
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(adjustFontSize)
        : null;

    resizeObserver?.observe(containerEl);

    const handleWindowResize = () => adjustFontSize();
    window.addEventListener("resize", handleWindowResize);

    // Adjust after DOM updates
    const rafId = requestAnimationFrame(adjustFontSize);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", handleWindowResize);
      cancelAnimationFrame(rafId);
    };
  }, [x, helpModeActive]);

  useEffect(() => {
    if (helpModeActive) {
      setFontSize(BASE_FONT_SIZE);
    }
  }, [helpModeActive]);

  return (
    <div className="mt-auto px-5 pb-6">
      <div className="bg-white text-black shadow-[0_0_0_1px_rgba(255,255,255,0.05)]">
        <div className="h-[200px] px-6 py-3 flex flex-col">
          <div className="text-black/60 font-extrabold text-xl pt-2 leading-none select-none">
            {helpModeActive ? "HELP" : "X"}
          </div>
          <div
            ref={containerRef}
            className="mt-auto self-end font-mono tabular-nums font-light tracking-tight leading-none w-full text-right"
          >
            {helpModeActive ? (
              <div className="text-black text-right text-2xl leading-relaxed break-words">
                {currentHelpText || "Press any key for help"}
              </div>
            ) : (
              <div
                ref={valueRef}
                className="inline-block whitespace-nowrap overflow-hidden max-w-full"
                style={{ fontSize: `${fontSize}px` }}
              >
                {x}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
