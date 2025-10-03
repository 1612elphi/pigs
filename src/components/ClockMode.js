"use client";

import { useState, useEffect } from "react";

export default function ClockMode({ isActive, onExit }) {
  const [time, setTime] = useState(new Date());

  // Update time every second
  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive]);

  // Exit on any key press
  useEffect(() => {
    if (!isActive) return;

    const handleKeyDown = () => {
      onExit();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isActive, onExit]);

  if (!isActive) return null;

  const hours = time.getHours().toString().padStart(2, "0");
  const minutes = time.getMinutes().toString().padStart(2, "0");
  const seconds = time.getSeconds().toString().padStart(2, "0");
  const dateStr = time.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-black">
      {/* Time display */}
      <div className="text-center">
        {/* Main time - hours and minutes */}
        <div className="flex items-center justify-center gap-4">
          <span
            className="font-univers-mono text-white tabular-nums tracking-tighter"
            style={{
              fontSize: "clamp(8rem, 20vw, 16rem)",
              fontWeight: 500,
              lineHeight: 1,
            }}
          >
            {hours}
          </span>
          <span
            className="font-univers-mono text-white/40 tabular-nums"
            style={{
              fontSize: "clamp(8rem, 20vw, 16rem)",
              fontWeight: 500,
              lineHeight: 1,
            }}
          >
            :
          </span>
          <span
            className="font-univers-mono text-white tabular-nums tracking-tighter"
            style={{
              fontSize: "clamp(8rem, 20vw, 16rem)",
              fontWeight: 500,
              lineHeight: 1,
            }}
          >
            {minutes}
          </span>
        </div>

        {/* Seconds - smaller, offset */}
        <div className="mt-4 flex justify-end pr-8">
          <span
            className="font-univers-mono text-white/60 tabular-nums tracking-tight transition-opacity duration-300"
            style={{
              fontSize: "clamp(2rem, 5vw, 4rem)",
              fontWeight: 400,
            }}
          >
            {seconds}
          </span>
        </div>

        {/* Date - subtle, below */}
        <div className="mt-12">
          <div className="font-sans text-white/30 uppercase tracking-[0.3em] text-sm">
            {dateStr}
          </div>
        </div>
      </div>

      {/* Subtle hint */}
      <div className="absolute bottom-8 left-0 right-0 text-center">
        <div className="font-sans text-white/10 uppercase tracking-[0.4em] text-xs">
          Press any key
        </div>
      </div>
    </div>
  );
}
