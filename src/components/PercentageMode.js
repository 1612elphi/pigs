"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { formatToMaxDigits } from "../utils/formatNumber";

const BASE_FONT_SIZE = 140;
const MIN_FONT_SIZE = 28;
const FONT_STEP = 6;

export default function PercentageMode({
  isActive,
  onExit,
  onHardReset,
  onShowTape,
  setStatus,
  onCommit,
  clipboard,
  setClipboard,
}) {
  const [percentage, setPercentage] = useState(100);
  const [baseValue, setBaseValue] = useState("0"); // The value at 100%
  const [displayValue, setDisplayValue] = useState("0"); // What's currently shown
  const containerRef = useRef(null);
  const valueRef = useRef(null);
  const [fontSize, setFontSize] = useState(BASE_FONT_SIZE);

  // When percentage changes, recalculate display value from base
  useEffect(() => {
    const base = parseFloat(baseValue);
    if (!Number.isFinite(base)) {
      setDisplayValue("0");
      return;
    }
    const result = (base * percentage) / 100;
    setDisplayValue(formatToMaxDigits(result));
  }, [percentage, baseValue]);

  // Auto-resize font to fit EntryPanel style
  useEffect(() => {
    if (!isActive) return;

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
      const heightRatio =
        availableHeight > 0 ? availableHeight / currentHeight : 1;
      const ratio = Math.min(widthRatio, heightRatio, 1);
      const nextSize = Math.max(
        MIN_FONT_SIZE,
        Math.floor((BASE_FONT_SIZE * ratio) / FONT_STEP) * FONT_STEP,
      );

      el.style.fontSize = `${nextSize}px`;
      setFontSize(nextSize);
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(adjustFontSize)
        : null;

    const containerEl = containerRef.current;
    if (containerEl) {
      resizeObserver?.observe(containerEl);
    }

    const handleWindowResize = () => adjustFontSize();
    window.addEventListener("resize", handleWindowResize);

    const rafId = requestAnimationFrame(adjustFontSize);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", handleWindowResize);
      cancelAnimationFrame(rafId);
    };
  }, [displayValue, isActive]);

  const handleCommit = useCallback(() => {
    const val = parseFloat(displayValue);
    if (!Number.isFinite(val)) {
      setStatus("Invalid value");
      return;
    }

    onCommit(displayValue, `${percentage}%`);
  }, [displayValue, percentage, onCommit, setStatus]);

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

      // C key - short press: cut to clipboard, long press: paste from clipboard
      if (key === "c") {
        e.preventDefault();
        const pressTime = Date.now();

        const handleKeyUp = () => {
          const duration = Date.now() - pressTime;
          if (duration > 1000) {
            // Long press - paste
            if (clipboard) {
              setDisplayValue(clipboard);
              const clipboardNum = parseFloat(clipboard);
              if (Number.isFinite(clipboardNum) && percentage !== 0) {
                setBaseValue(String((clipboardNum * 100) / percentage));
              }
              setStatus(`Pasted ${clipboard}`);
            }
          } else {
            // Short press - cut
            setClipboard(displayValue);
            setStatus(`Cut ${displayValue} to clipboard`);
          }
          window.removeEventListener("keyup", handleKeyUpListener);
        };

        const handleKeyUpListener = (upEvent) => {
          if (upEvent.key.toLowerCase() === "c") {
            handleKeyUp();
          }
        };

        window.addEventListener("keyup", handleKeyUpListener);
        return;
      }

      // P/Q - adjust percentage
      if (key === "p") {
        e.preventDefault();
        setPercentage((prev) => Math.max(0, prev - 1));
        return;
      }

      if (key === "q") {
        e.preventDefault();
        setPercentage((prev) => Math.min(1000, prev + 1));
        return;
      }

      // Number input - append to display value, then recalculate base
      if (/^[0-9]$/.test(key)) {
        e.preventDefault();
        setDisplayValue((prev) => {
          const newDisplay = prev === "0" ? key : prev + key;
          // Update base to reflect this new display at current percentage
          const newDisplayNum = parseFloat(newDisplay);
          if (Number.isFinite(newDisplayNum) && percentage !== 0) {
            setBaseValue(String((newDisplayNum * 100) / percentage));
          }
          return newDisplay;
        });
        return;
      }

      // Decimal point
      if (key === "." || key === ",") {
        e.preventDefault();
        setDisplayValue((prev) => {
          if (prev.includes(".")) return prev;
          const newDisplay = prev === "" ? "0." : prev + ".";
          return newDisplay;
        });
        return;
      }

      // Backspace (H key)
      if (key === "h") {
        e.preventDefault();
        setDisplayValue((prev) => {
          const newDisplay = prev.length <= 1 ? "0" : prev.slice(0, -1);
          // Update base
          const newDisplayNum = parseFloat(newDisplay);
          if (Number.isFinite(newDisplayNum) && percentage !== 0) {
            setBaseValue(String((newDisplayNum * 100) / percentage));
          } else {
            setBaseValue("0");
          }
          return newDisplay;
        });
        return;
      }

      // G key - Invert sign
      if (key === "g") {
        e.preventDefault();
        setDisplayValue((prev) => {
          const val = parseFloat(prev);
          if (!Number.isFinite(val)) return prev;
          const newDisplay = String(-val);
          // Update base
          const newDisplayNum = parseFloat(newDisplay);
          if (Number.isFinite(newDisplayNum) && percentage !== 0) {
            setBaseValue(String((newDisplayNum * 100) / percentage));
          }
          return newDisplay;
        });
        return;
      }

      // R or J - Commit calculated value
      if (key === "r" || key === "j") {
        e.preventDefault();
        handleCommit();
        return;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isActive, onExit, onHardReset, onShowTape, handleCommit]);

  if (!isActive) return null;

  return (
    <div className="flex-1 flex flex-col">
      {/* Percentage display */}
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="text-center">
          <div className="text-9xl font-univers-mono text-white tabular-nums tracking-tight" style={{ fontWeight: 500 }}>
            {percentage}%
          </div>
        </div>
      </div>

      {/* Entry panel styled like main calculator */}
      <div className="mt-auto px-5 pb-6">
        <div className="bg-white text-black shadow-[0_0_0_1px_rgba(255,255,255,0.05)]">
          <div className="h-[200px] px-6 py-3 flex flex-col">
            <div className="text-black/60 font-extrabold text-xl pt-2 leading-none select-none">
              VALUE
            </div>
            <div
              ref={containerRef}
              className="mt-auto self-end font-univers-mono tabular-nums tracking-tight leading-none w-full text-right"
              style={{ fontWeight: 300 }}
            >
              <div
                ref={valueRef}
                className="inline-block whitespace-nowrap overflow-hidden max-w-full"
                style={{ fontSize: `${fontSize}px` }}
              >
                {displayValue}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
