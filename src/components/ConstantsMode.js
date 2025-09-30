"use client";

import { useState, useEffect, useRef } from "react";
import { constantsLibrary } from "../utils/constants";

export default function ConstantsMode({
  isActive,
  onExit,
  onHardReset,
  onShowTape,
  setStatus,
  onCommit,
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const itemRefs = useRef([]);
  const listRef = useRef(null);

  // Auto-scroll selected item into view
  useEffect(() => {
    if (!isActive) return;

    const selectedItem = itemRefs.current[selectedIndex];
    if (selectedItem && typeof selectedItem.scrollIntoView === "function") {
      selectedItem.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [selectedIndex, isActive]);

  useEffect(() => {
    if (!isActive) return;

    const handleKeyDown = (e) => {
      const key = typeof e.key === "string" ? e.key.toLowerCase() : "";

      // Handle D key - exit or hard reset
      if (key === "d") {
        e.preventDefault();
        const pressTime = Date.now();

        const handleKeyUp = () => {
          const duration = Date.now() - pressTime;
          if (duration > 3000) {
            onHardReset();
            window.location.reload();
          } else {
            onExit();
          }
          window.removeEventListener("keyup", handleKeyUpListener);
        };

        const handleKeyUpListener = (upEvent) => {
          if (upEvent.key.toLowerCase() === "d") {
            handleKeyUp();
          }
        };

        window.addEventListener("keyup", handleKeyUpListener);
        return;
      }

      // A key - show tape
      if (key === "a") {
        e.preventDefault();
        onShowTape();
        return;
      }

      // P/Q - navigate list
      if (key === "p") {
        e.preventDefault();
        setSelectedIndex((prev) => Math.max(0, prev - 1));
        return;
      }

      if (key === "q") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          Math.min(constantsLibrary.length - 1, prev + 1),
        );
        return;
      }

      // R - Select constant (same as J - push)
      if (key === "r" || key === "j") {
        e.preventDefault();
        const constant = constantsLibrary[selectedIndex];
        onCommit(constant.value.toString(), constant.name);
        return;
      }

      // C - Lift (copy to X without exiting)
      if (key === "c") {
        e.preventDefault();
        const constant = constantsLibrary[selectedIndex];
        onCommit(constant.value.toString(), constant.name, true);
        return;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    isActive,
    selectedIndex,
    onExit,
    onHardReset,
    onShowTape,
    setStatus,
    onCommit,
  ]);

  if (!isActive) return null;

  const selectedConstant = constantsLibrary[selectedIndex];
  itemRefs.current = [];

  return (
    <div className="flex-1 flex flex-col">
      {/* Constants list */}
      <main className="flex-1 px-6 mt-4 overflow-hidden flex flex-col">
        <div className="mb-4">
          <h2 className="text-xl font-bold mb-1">CONSTANTS LIBRARY</h2>
          <div className="text-sm text-white/60 uppercase">
            Turn dial · Push/lift desired values
          </div>
        </div>

        {/* Scrollable list with auto-scroll behavior like menu */}
        <div
          ref={listRef}
          className="flex-1 overflow-y-auto mb-2 max-h-[calc(100vh-400px)]"
        >
          <div className="space-y-1">
            {constantsLibrary.map((constant, index) => (
              <div
                key={constant.id}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                className={`
                  px-4 py-3 transition-colors
                  ${
                    index === selectedIndex
                      ? "bg-white text-black"
                      : "bg-white/5"
                  }
                `}
              >
                <div className="flex items-baseline justify-between">
                  <div className="flex-1">
                    <div className="font-bold uppercase">{constant.name}</div>
                    <div
                      className={`text-sm ${index === selectedIndex ? "text-black/60" : "text-white/60"}`}
                    >
                      {constant.description}
                    </div>
                  </div>
                  <div
                    className={`text-2xl font-mono ml-4 ${index === selectedIndex ? "text-black/80" : "text-white/80"}`}
                  >
                    {constant.symbol}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Large display box at bottom - like entry panel */}
        <div className="border-t-2 border-white/20 pt-4">
          <div className="bg-white px-6 py-8">
            <div className="text-center">
              <div className="text-4xl font-mono text-black font-bold mb-2">
                {selectedConstant.symbol}
              </div>
              <div className="text-2xl font-mono text-black mb-2">
                {typeof selectedConstant.value === "number"
                  ? selectedConstant.value.toExponential(12)
                  : selectedConstant.value}
              </div>
              <div className="text-sm text-black/60">
                {selectedConstant.name}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}