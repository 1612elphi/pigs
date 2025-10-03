"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { allAspectRatios } from "../utils/aspectRatios";
import { formatToMaxDigits } from "../utils/formatNumber";

export default function AspectRatioMode({
  isActive,
  onExit,
  onHardReset,
  onShowTape,
  setStatus,
  onCommit,
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [step, setStep] = useState(1); // Step 1: select ratio, Step 2: calculate dimensions
  const [inputMode, setInputMode] = useState("width"); // "width" or "height"
  const [inputValue, setInputValue] = useState("");
  const itemRefs = useRef([]);

  // Auto-scroll selected item into view
  useEffect(() => {
    if (!isActive || step !== 1) return;

    const selectedItem = itemRefs.current[selectedIndex];
    if (selectedItem && typeof selectedItem.scrollIntoView === "function") {
      selectedItem.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [selectedIndex, isActive, step]);

  const selectedRatio = allAspectRatios[selectedIndex];

  const calculateDimension = useCallback(() => {
    if (!inputValue || !selectedRatio) return null;

    const val = parseFloat(inputValue);
    if (!Number.isFinite(val) || val <= 0) return null;

    let calculated;
    if (inputMode === "width") {
      // Calculate height from width
      calculated = val / selectedRatio.decimal;
    } else {
      // Calculate width from height
      calculated = val * selectedRatio.decimal;
    }

    return Number.isFinite(calculated) ? calculated : null;
  }, [inputValue, inputMode, selectedRatio]);

  const handleConfirmRatio = useCallback(() => {
    setStep(2);
    setInputValue("");
    setStatus(`Enter ${inputMode} dimension`);
  }, [inputMode, setStatus]);

  const handleToggleInputMode = useCallback(() => {
    setInputMode((prev) => {
      const next = prev === "width" ? "height" : "width";
      setStatus(`Enter ${next} dimension`);
      return next;
    });
    setInputValue("");
  }, [setStatus]);

  const handleCommit = useCallback(() => {
    const calculated = calculateDimension();
    if (calculated == null) {
      setStatus("Invalid input");
      return;
    }

    const formatted = formatToMaxDigits(calculated);
    const label = inputMode === "width" ? "Height" : "Width";
    onCommit(formatted, `${selectedRatio.label} ${label}`);
  }, [calculateDimension, inputMode, selectedRatio, onCommit, setStatus]);

  const handleBackToRatioSelect = useCallback(() => {
    setStep(1);
    setInputValue("");
    setStatus("Select aspect ratio");
  }, [setStatus]);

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
            if (step === 2) {
              handleBackToRatioSelect();
            } else {
              onExit();
            }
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

      // Step 1: Browse ratios
      if (step === 1) {
        // P/Q - navigate list
        if (key === "p") {
          e.preventDefault();
          setSelectedIndex((prev) => Math.max(0, prev - 1));
          return;
        }

        if (key === "q") {
          e.preventDefault();
          setSelectedIndex((prev) =>
            Math.min(allAspectRatios.length - 1, prev + 1),
          );
          return;
        }

        // R or J - Select ratio
        if (key === "r" || key === "j") {
          e.preventDefault();
          handleConfirmRatio();
          return;
        }
      }

      // Step 2: Input dimension
      if (step === 2) {
        // Number input
        if (/^[0-9]$/.test(key)) {
          e.preventDefault();
          setInputValue((prev) => {
            if (prev === "0") return key;
            return prev + key;
          });
          return;
        }

        // Decimal point
        if (key === "." || key === ",") {
          e.preventDefault();
          setInputValue((prev) => {
            if (prev.includes(".")) return prev;
            return prev === "" ? "0." : prev + ".";
          });
          return;
        }

        // Backspace (H key)
        if (key === "h") {
          e.preventDefault();
          setInputValue((prev) => {
            if (prev.length <= 1) return "0";
            return prev.slice(0, -1);
          });
          return;
        }

        // I key - Toggle width/height (swap)
        if (key === "i") {
          e.preventDefault();
          handleToggleInputMode();
          return;
        }

        // R or J - Commit calculated value
        if (key === "r" || key === "j") {
          e.preventDefault();
          handleCommit();
          return;
        }

        // G key - Invert input value sign
        if (key === "g") {
          e.preventDefault();
          setInputValue((prev) => {
            const val = parseFloat(prev);
            if (!Number.isFinite(val)) return prev;
            return String(-val);
          });
          return;
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    isActive,
    step,
    selectedIndex,
    onExit,
    onHardReset,
    onShowTape,
    handleConfirmRatio,
    handleToggleInputMode,
    handleCommit,
    handleBackToRatioSelect,
  ]);

  if (!isActive) return null;

  itemRefs.current = [];

  const calculatedValue = calculateDimension();

  return (
    <div className="flex-1 flex flex-col">
      <main className="flex-1 px-6 mt-4 overflow-hidden flex flex-col">
        {step === 1 ? (
          <>
            {/* Step 1: Ratio selection */}
            <div className="mb-4">
              <h2 className="text-xl font-bold mb-1">ASPECT RATIO CALCULATOR</h2>
              <div className="text-sm text-white/60 uppercase">
                Turn dial · Click to select ratio
              </div>
            </div>

            {/* Scrollable list */}
            <div className="flex-1 overflow-y-auto mb-2 max-h-[calc(100vh-400px)]">
              <div className="space-y-1">
                {allAspectRatios.map((ratio, index) => (
                  <div
                    key={ratio.id}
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
                        <div className="font-bold uppercase text-lg">
                          {ratio.label}
                        </div>
                        <div
                          className={`text-xs uppercase mb-1 ${index === selectedIndex ? "text-black/50" : "text-white/50"}`}
                        >
                          {ratio.groupLabel}
                        </div>
                        <div
                          className={`text-sm ${index === selectedIndex ? "text-black/70" : "text-white/60"}`}
                        >
                          {ratio.description}
                        </div>
                      </div>
                      <div
                        className={`text-xl font-mono ml-4 ${index === selectedIndex ? "text-black/80" : "text-white/80"}`}
                      >
                        {ratio.decimal.toFixed(3)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Display box at bottom */}
            <div className="border-t-2 border-white/20 pt-4">
              <div className="bg-white px-6 py-8">
                <div className="text-center">
                  <div className="text-5xl font-mono text-black font-bold mb-2">
                    {selectedRatio.label}
                  </div>
                  <div className="text-2xl font-mono text-black/60 mb-3">
                    {selectedRatio.decimal.toFixed(6)}
                  </div>
                  <div className="text-sm text-black/60 uppercase">
                    {selectedRatio.groupLabel}
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Step 2: Dimension calculator */}
            <div className="mb-4">
              <h2 className="text-xl font-bold mb-1">
                {selectedRatio.label} CALCULATOR
              </h2>
              <div className="text-sm text-white/60 uppercase">
                Enter dimension · Swap to toggle · Push to commit
              </div>
            </div>

            {/* Input display */}
            <div className="space-y-4">
              {/* Current ratio info */}
              <div className="bg-white/10 px-6 py-4">
                <div className="text-sm text-white/60 uppercase mb-2">
                  Selected Ratio
                </div>
                <div className="text-3xl font-mono font-bold">
                  {selectedRatio.label}
                </div>
                <div className="text-sm text-white/60 mt-1">
                  {selectedRatio.description}
                </div>
              </div>

              {/* Input field */}
              <div className="bg-white/5 px-6 py-6">
                <div className="text-sm text-white/60 uppercase mb-2">
                  {inputMode === "width" ? "Width Input" : "Height Input"}
                </div>
                <div className="text-4xl font-mono font-bold text-white">
                  {inputValue || "0"}
                </div>
              </div>

              {/* Calculated output */}
              <div
                className={`px-6 py-6 ${calculatedValue ? "bg-white" : "bg-white/10"}`}
              >
                <div
                  className={`text-sm uppercase mb-2 ${calculatedValue ? "text-black/60" : "text-white/60"}`}
                >
                  {inputMode === "width"
                    ? "Calculated Height"
                    : "Calculated Width"}
                </div>
                <div
                  className={`text-4xl font-mono font-bold ${calculatedValue ? "text-black" : "text-white/40"}`}
                >
                  {calculatedValue
                    ? formatToMaxDigits(calculatedValue)
                    : "—"}
                </div>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
