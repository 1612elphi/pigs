"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { deeperMathOperations } from "../utils/deeperMath";
import { formatToMaxDigits } from "../utils/formatNumber";

export default function DeeperMathMode({
  isActive,
  onExit,
  onHardReset,
  onShowTape,
  setStatus,
  x,
  stack,
  setX,
  addToTape,
  saveToHistory,
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const itemRefs = useRef([]);

  // Auto-scroll selected item into view
  useEffect(() => {
    if (!isActive) return;

    const selectedItem = itemRefs.current[selectedIndex];
    if (selectedItem && typeof selectedItem.scrollIntoView === "function") {
      selectedItem.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [selectedIndex, isActive]);

  const executeOperation = useCallback((operation) => {
    if (!operation) return;

    const xVal = parseFloat(x === "" ? "0" : x);

    // Save to history before operation
    saveToHistory();

    let result;
    let statusMessage;

    try {
      if (operation.usesStack) {
        // Operations that use both X and R1 (like NPR, NCR)
        const r1Val = parseFloat(stack[0]);
        result = operation.operation(xVal, r1Val);
        statusMessage = `${operation.label}(${xVal}, ${r1Val}) = ${result}`;
      } else {
        // Operations that only use X
        result = operation.operation(xVal);
        statusMessage = `${operation.label}(${xVal}) = ${result}`;
      }

      if (!Number.isFinite(result)) {
        setStatus(`Error: ${operation.label} result undefined`);
        return;
      }

      const formattedResult = formatToMaxDigits(result);
      setX(formattedResult);
      setStatus(statusMessage);
      addToTape(operation.label, formattedResult);

      // Exit back to main calculator interface
      onExit();
    } catch (error) {
      setStatus(`Error: ${operation.label} failed`);
      console.error(`Operation ${operation.id} failed:`, error);
    }
  }, [x, stack, saveToHistory, setStatus, setX, addToTape, onExit]);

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

      // P/Q - navigate grid
      if (key === "p") {
        e.preventDefault();
        setSelectedIndex((prev) => Math.max(0, prev - 1));
        return;
      }

      if (key === "q") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          Math.min(deeperMathOperations.length - 1, prev + 1),
        );
        return;
      }

      // R or J - Execute operation
      if (key === "r" || key === "j") {
        e.preventDefault();
        const operation = deeperMathOperations[selectedIndex];
        executeOperation(operation);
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
    x,
    stack,
    setX,
    setStatus,
    addToTape,
    saveToHistory,
    executeOperation,
  ]);

  if (!isActive) return null;

  const selectedOperation = deeperMathOperations[selectedIndex];
  itemRefs.current = [];

  // Calculate grid position for selected item
  const cols = 4;
  const selectedRow = Math.floor(selectedIndex / cols);
  const selectedCol = selectedIndex % cols;

  return (
    <div className="flex-1 flex flex-col">
      <main className="flex-1 px-6 mt-4 overflow-hidden flex flex-col">
        <div className="mb-4">
          <h2 className="text-xl font-bold mb-1">DEEPER MATH</h2>
          <div className="text-sm text-white/60 uppercase">
            Turn dial to select. Click dial or push to use.
          </div>
        </div>

        {/* Grid display */}
        <div className="flex-1 overflow-y-auto mb-2 max-h-[calc(100vh-400px)]">
          <div className="grid grid-cols-4">
            {deeperMathOperations.map((operation, index) => {
              const isSelected = index === selectedIndex;
              const row = Math.floor(index / 4);
              const col = index % 4;
              const isCheckerDark = (row + col) % 2 === 0;

              return (
                <div
                  key={operation.id}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  className={`
                    px-4 py-6 transition-colors flex items-center justify-center
                    ${
                      isSelected
                        ? "bg-white text-black"
                        : isCheckerDark
                          ? "bg-white/10"
                          : "bg-black"
                    }
                  `}
                >
                  <div className={`text-lg font-bold uppercase font-mono ${isSelected ? "text-black" : "text-white"}`}>
                    {operation.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Description box at bottom */}
        <div className="border-t-2 border-white/20 pt-4">
          <div className="bg-white px-6 py-6">
            <div className="text-black">
              <div className="text-2xl font-bold uppercase mb-2">
                {selectedOperation.label}
              </div>
              <div className="text-sm">
                {selectedOperation.description}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}