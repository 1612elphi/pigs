"use client";

import { useEffect, useRef } from "react";

export default function TapeDisplay({ tape, isVisible, onClose }) {
  const scrollContainerRef = useRef(null);

  // Close on Escape key
  useEffect(() => {
    if (!isVisible) return;

    const handleKeyDown = (e) => {
      const key = typeof e.key === "string" ? e.key.toLowerCase() : "";

      if (key === "escape" || key === "a") {
        e.preventDefault();
        onClose();
        return;
      }

      if (key === "p" || key === "q") {
        const container = scrollContainerRef.current;
        if (!container) return;

        e.preventDefault();
        const scrollStep = 80;
        const direction = key === "p" ? -1 : 1;
        container.scrollBy({ top: direction * scrollStep, behavior: "smooth" });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/50  z-50 flex items-center justify-center">
      <div className="bg-white text-black max-w-2xl max-h-[80vh] w-full mx-4 overflow-hidden">
        <div className="px-6 py-4 border-b border-black/10">
          <div className="flex items-center justify-between">
            <h2 className="font-extrabold text-xl">TICKER TAPE</h2>
            <div className="text-sm text-black/60">
              Press TAPE key to close <br /> Use dial to scroll
            </div>
          </div>
        </div>

        <div
          ref={scrollContainerRef}
          className="p-6 max-h-96 overflow-y-auto"
        >
          {tape.length === 0 ? (
            <div className="text-center text-black/60 py-8">
              No calculations recorded yet
            </div>
          ) : (
            <div className="space-y-2">
              {tape.map((entry, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-2 border-b border-black/10 last:border-b-0"
                >
                  <div className="text-sm text-black/60 font-mono">
                    {new Date(entry.timestamp).toLocaleTimeString()}
                  </div>
                  <div className="font-mono text-right">
                    <div className="text-sm text-black/80">{entry.operation}</div>
                    <div className="font-semibold">{entry.result}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
