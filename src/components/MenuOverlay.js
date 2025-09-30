"use client";

import { useEffect, useRef } from "react";

export default function MenuOverlay({
  title,
  helperText,
  options,
  selectedIndex,
  isVisible,
  onClose,
}) {
  const itemRefs = useRef([]);
  const listRef = useRef(null);

  useEffect(() => {
    if (!isVisible) return;

    const selectedItem = itemRefs.current[selectedIndex];
    if (selectedItem && typeof selectedItem.scrollIntoView === "function") {
      selectedItem.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [selectedIndex, isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const handleKeyDown = (e) => {
      const key = e.key?.toLowerCase() ?? "";
      if (key === "escape") {
        e.preventDefault();
        onClose?.();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  itemRefs.current = [];

  return (
    <div className="flex-1 px-4 pb-6 mt-4">
      <div className="h-full backdrop-blur-sm overflow-hidden">
        <div
          ref={listRef}
          className="overflow-y-auto max-h-[calc(100vh-260px)] divide-y divide-white/10"
        >
          {options.map((option, index) => {
            const isActive = index === selectedIndex;
            return (
              <div
                key={`${index}-${option}`}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                className={`px-4 py-2 font-mono text-lg uppercase ${
                  isActive
                    ? "bg-white text-black font-bold"
                    : "text-white/80"
                }`}
              >
                {option}
              </div>
            );
          })}
        </div>
        {helperText ? (
          <div className="px-5 py-4 border-t border-white/10 text-[11px] uppercase tracking-[0.24em] text-white/40">
            {helperText}
          </div>
        ) : null}
      </div>
    </div>
  );
}
