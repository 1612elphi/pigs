"use client";

import { useEffect, useRef, useState } from "react";

const BASE_FONT_SIZES = {
  large: 44,
  normal: 28,
  dim: 24,
};

const MIN_FONT_SIZES = {
  large: 20,
  normal: 16,
  dim: 14,
};

const FONT_STEP = 2;

/**
 * Small presentational component to render a single stack row with a line above it,
 * a left-aligned label (R1..R5) and a right-aligned value.
 */
export default function StackRow({ label, value, variant = "dim" }) {
  const containerRef = useRef(null);
  const valueRef = useRef(null);

  const baseSize = BASE_FONT_SIZES[variant] ?? BASE_FONT_SIZES.dim;
  const minSize = MIN_FONT_SIZES[variant] ?? MIN_FONT_SIZES.dim;

  const [fontSize, setFontSize] = useState(baseSize);

  useEffect(() => {
    setFontSize(baseSize);
  }, [baseSize]);

  useEffect(() => {
    const containerEl = containerRef.current;
    const valueEl = valueRef.current;
    if (!containerEl || !valueEl) return;

    const adjustFontSize = () => {
      if (!containerRef.current || !valueRef.current) return;

      const container = containerRef.current;
      const valueNode = valueRef.current;

      const availableWidth = container.clientWidth;
      const availableHeight = container.clientHeight;

      valueNode.style.fontSize = `${baseSize}px`;

      const currentWidth = valueNode.scrollWidth || 1;
      const currentHeight = valueNode.scrollHeight || 1;

      if (currentWidth === 0 || currentHeight === 0) return;

      const widthRatio = availableWidth > 0 ? availableWidth / currentWidth : 1;
      const heightRatio = availableHeight > 0 ? availableHeight / currentHeight : 1;
      const ratio = Math.min(widthRatio, heightRatio, 1);

      const nextSize = Math.max(
        minSize,
        Math.floor((baseSize * ratio) / FONT_STEP) * FONT_STEP,
      );

      valueNode.style.fontSize = `${nextSize}px`;
      setFontSize(nextSize);
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(adjustFontSize)
        : null;

    resizeObserver?.observe(containerEl);

    const handleWindowResize = () => adjustFontSize();
    window.addEventListener("resize", handleWindowResize);

    const rafId = requestAnimationFrame(adjustFontSize);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", handleWindowResize);
      cancelAnimationFrame(rafId);
    };
  }, [value, baseSize, minSize]);

  const variantColor =
    variant === "large" ? "text-white" : "text-white/90";

  return (
    <div className="relative h-20 flex items-end">
      <div className="w-12 text-sm font-extrabold text-white/60 select-none">
        {label}
      </div>
      <div className="absolute left-0 right-0 top-4 h-[2px] bg-white/20" />
      <div
        ref={containerRef}
        className={`ml-auto pr-1 flex-1 flex justify-end items-end font-mono tabular-nums font-light tracking-widest leading-none ${variantColor}`}
      >
        <div
          ref={valueRef}
          className="inline-block whitespace-nowrap overflow-hidden max-w-full"
          style={{ fontSize: `${fontSize}px` }}
        >
          {value}
        </div>
      </div>
    </div>
  );
}
