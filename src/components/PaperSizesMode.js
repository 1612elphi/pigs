"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { paperSizeGroups } from "../utils/paperSizes";

const LONG_PRESS_DURATION = 1000;

const wrapIndex = (index, length) => {
  if (length === 0) return 0;
  return (index + length) % length;
};

const formatMillimeters = (value) => {
  if (value == null) return "—";
  const rounded = Math.round(value * 10) / 10;
  return `${rounded.toString()} mm`;
};

const formatInches = (value) => {
  if (value == null) return "—";
  const rounded = Math.round(value * 100) / 100;
  return `${rounded.toFixed(2)} in`;
};

const formatAreaSquareMeters = (widthMm, heightMm) => {
  if (widthMm == null || heightMm == null) return "—";
  const areaSquareMeters = (widthMm * heightMm) / 1_000_000;
  return `${areaSquareMeters.toFixed(3)} m²`;
};

const formatAspect = (widthMm, heightMm) => {
  if (!widthMm || !heightMm) return "—";
  const orientation = heightMm >= widthMm ? "Portrait" : "Landscape";
  const major = Math.max(widthMm, heightMm);
  const minor = Math.min(widthMm, heightMm);
  const ratio = (major / minor).toFixed(3);
  const ratioLabel =
    orientation === "Portrait" ? `1 : ${ratio}` : `${ratio} : 1`;
  return `${orientation} · ${ratioLabel}`;
};

export default function PaperSizesMode({
  isActive,
  onExit,
  onHardReset,
  onShowTape,
  setStatus,
  onCommit,
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeField, setActiveField] = useState("width");
  const longPressRef = useRef({ timer: null, triggered: false });
  const tapePressRef = useRef(false);

  const items = useMemo(() => {
    const flattened = [];

    paperSizeGroups.forEach((group) => {
      group.sizes.forEach((size) => {
        const enriched = {
          ...size,
          groupId: group.id,
          groupLabel: group.label,
          groupDescription: group.description,
        };
        flattened.push(enriched);
      });
    });

    return flattened;
  }, []);

  const selectedItem = items[selectedIndex] ?? items[0] ?? null;
  const highlightedValueMm =
    selectedItem == null
      ? null
      : activeField === "width"
        ? selectedItem.widthMm
        : selectedItem.heightMm;

  const toggleActiveField = useCallback(() => {
    setActiveField((prev) => {
      const nextField = prev === "width" ? "height" : "width";
      const label = nextField === "width" ? "Width" : "Height";
      setStatus?.(`${label} selected`);
      return nextField;
    });
  }, [setStatus]);

  const pushHighlightedValue = useCallback(() => {
    if (typeof onCommit !== "function") return;
    if (highlightedValueMm == null) return;

    const rounded = Math.round(highlightedValueMm * 1000) / 1000;
    onCommit(String(rounded), activeField);
  }, [activeField, highlightedValueMm, onCommit]);

  useEffect(() => {
    if (!isActive) return;
    if (!selectedItem) return;

    setStatus?.(
      `${selectedItem.label}: ${formatMillimeters(selectedItem.widthMm)} × ${formatMillimeters(selectedItem.heightMm)}`,
    );
  }, [isActive, selectedItem, setStatus]);

  useEffect(() => {
    if (!isActive) return;
    setActiveField("width");
  }, [isActive, selectedIndex]);

  useEffect(() => {
    if (!isActive) return;

    const startLongPress = () => {
      longPressRef.current.triggered = false;
      if (longPressRef.current.timer) clearTimeout(longPressRef.current.timer);
      longPressRef.current.timer = setTimeout(() => {
        longPressRef.current.triggered = true;
        onHardReset?.();
        setStatus?.("System reset");
      }, LONG_PRESS_DURATION);
    };

    const cancelLongPress = () => {
      if (longPressRef.current.timer) {
        clearTimeout(longPressRef.current.timer);
        longPressRef.current.timer = null;
      }
    };

    const handleSelectionChange = (direction) => {
      setSelectedIndex((prev) => wrapIndex(prev + direction, items.length));
      setActiveField("width");
    };

    const handleKeyDown = (e) => {
      const key = e.key.toLowerCase();

      if (key === "d") {
        if (!longPressRef.current.timer) startLongPress();
        e.preventDefault();
        return;
      }

      if (key === "a") {
        e.preventDefault();
        tapePressRef.current = true;
        return;
      }

      if (key === "p" || key === "arrowup") {
        e.preventDefault();
        handleSelectionChange(-1);
        return;
      }

      if (key === "q" || key === "arrowdown") {
        e.preventDefault();
        handleSelectionChange(1);
        return;
      }

      if (key === "i") {
        e.preventDefault();
        toggleActiveField();
        return;
      }

      if (key === "j") {
        e.preventDefault();
        pushHighlightedValue();
        return;
      }

      if (key === "escape") {
        e.preventDefault();
        onExit?.();
        return;
      }

      if (key === "r" || key === "enter") {
        e.preventDefault();
        return;
      }
    };

    const handleKeyUp = (e) => {
      const key = e.key.toLowerCase();

      if (key === "d") {
        e.preventDefault();
        const wasTriggered = longPressRef.current.triggered;
        cancelLongPress();
        if (!wasTriggered) {
          onExit?.();
        }
        return;
      }

      if (key === "a") {
        e.preventDefault();
        if (tapePressRef.current) {
          tapePressRef.current = false;
          onShowTape?.();
          setStatus?.("");
        }
        return;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      cancelLongPress();
      tapePressRef.current = false;
    };
  }, [
    isActive,
    items.length,
    onExit,
    onHardReset,
    onShowTape,
    setStatus,
    pushHighlightedValue,
    toggleActiveField,
  ]);

  if (!isActive || !selectedItem) return null;

  const previewAspect = selectedItem.widthMm / selectedItem.heightMm || 1;
  const prevItem = items[wrapIndex(selectedIndex - 1, items.length)];
  const nextItem = items[wrapIndex(selectedIndex + 1, items.length)];
  const isWidthActive = activeField === "width";
  const isHeightActive = activeField === "height";

  return (
    <div className="flex-1 min-h-0 px-6 pb-6 mt-4 flex flex-col gap-6">
      <div className="flex items-center justify-center gap-8 text-center">
        <div className="w-32 text-xs uppercase tracking-[0.24em] text-white/20 truncate">
          {prevItem?.label}
        </div>
        <div className="flex-1">
          <div className="text-xs uppercase tracking-[0.24em] text-white/50">
            {selectedItem.groupLabel}
          </div>
          <div className="mt-2 text-4xl font-extrabold text-white">
            {selectedItem.label}
          </div>
          <div className="mt-2 text-sm text-white/70">
            {selectedItem.series} · {selectedItem.region}
          </div>
        </div>
        <div className="w-32 text-xs uppercase tracking-[0.24em] text-white/20 truncate">
          {nextItem?.label}
        </div>
      </div>
      <div className="bg-white/5 border border-white/10 px-6 py-6 grid gap-8 items-start grid-cols-[2fr_1fr]">
        <div className="grid gap-5 text-sm text-white/80">
          <div>
            <div className="text-[11px] uppercase tracking-[0.24em] text-white/40">
              Description
            </div>
            <div className="mt-2 text-xs text-white/60 leading-relaxed">
              {selectedItem.groupDescription || "Standard paper size."}
            </div>
            <div className="mt-3 text-[11px] uppercase tracking-[0.24em] text-white/40">
              Swap toggles field · Push commits selection
            </div>
          </div>
          <div className="flex flex-col gap-4 text-sm">
            <div
              className={`border px-4 py-3 transition-colors ${
                isWidthActive
                  ? "bg-white text-black border-white/80"
                  : "bg-white/10 text-white/80 border-white/20"
              }`}
            >
              <div
                className={`text-[11px] uppercase tracking-[0.24em] ${
                  isWidthActive ? "text-black/60" : "text-white/40"
                }`}
              >
                Width
              </div>
              <div className="mt-1 font-mono text-lg">
                {formatMillimeters(selectedItem.widthMm)}
              </div>
              <div
                className={`text-xs ${isWidthActive ? "text-black/40" : "text-white/50"}`}
              >
                {formatInches(selectedItem.widthIn)}
              </div>
            </div>
            <div
              className={`border px-4 py-3 ${
                isHeightActive
                  ? "bg-white text-black border-white/80"
                  : "bg-white/10 text-white/80 border-white/20"
              }`}
            >
              <div
                className={`text-[11px] uppercase tracking-[0.24em] ${
                  isHeightActive ? "text-black/60" : "text-white/40"
                }`}
              >
                Height
              </div>
              <div className="mt-1 font-mono text-lg">
                {formatMillimeters(selectedItem.heightMm)}
              </div>
              <div
                className={`text-xs ${isHeightActive ? "text-black/60" : "text-white/50"}`}
              >
                {formatInches(selectedItem.heightIn)}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-white/80">
              <div>
                <div className="text-[11px] uppercase tracking-[0.24em] text-white/40">
                  Aspect
                </div>
                <div className="mt-1 font-mono text-base text-white">
                  {formatAspect(selectedItem.widthMm, selectedItem.heightMm)}
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-[0.24em] text-white/40">
                  Area
                </div>
                <div className="mt-1 font-mono text-base text-white">
                  {formatAreaSquareMeters(selectedItem.widthMm, selectedItem.heightMm)}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full max-w-[220px] self-stretch flex items-center justify-center">
          <div className="w-full bg-white/10 border border-white/20 p-1">
            <div
              className="w-full bg-white text-black flex items-center justify-center font-sans text-sm"
              style={{ aspectRatio: previewAspect || 1 }}
            >
              {selectedItem.label}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
