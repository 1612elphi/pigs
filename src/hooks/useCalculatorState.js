"use client";

import { useState, useRef, useEffect } from "react";

export function useCalculatorState() {
  // X register (entry buffer) as a string to preserve leading/trailing dots during typing
  const [x, setX] = useState("0");

  // Extended stack - supports up to 50 registers: [R1, R2, R3, ..., R50]
  // R1 is closest to X (top of the stack).
  const [stack, setStack] = useState(Array(50).fill("0"));

  // Stack view position for scrolling (0 = showing R1-R5)
  const [stackViewOffset, setStackViewOffset] = useState(0);

  // A small status message to mirror the screenshot ("Pushed 1612 to stack")
  const [status, setStatus] = useState("");

  // Clipboard for cut/paste operations
  const [clipboard, setClipboard] = useState("0");

  // History for undo/redo functionality
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  // Calculation tape for the A key display - load from localStorage on mount
  const [tape, setTape] = useState(() => {
    if (typeof window === "undefined") return [];
    try {
      const stored = localStorage.getItem("pigs_tape");
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error("Failed to load tape from localStorage:", error);
      return [];
    }
  });

  // Help mode state
  const [helpModeActive, setHelpModeActive] = useState(false);
  const [currentHelpText, setCurrentHelpText] = useState("");

  // Refs to always have the latest state in handlers (avoid stale closures)
  const xRef = useRef(x);
  const stackRef = useRef(stack);
  const clipboardRef = useRef(clipboard);
  const historyRef = useRef(history);
  const historyIndexRef = useRef(historyIndex);

  useEffect(() => {
    xRef.current = x;
  }, [x]);
  useEffect(() => {
    stackRef.current = stack;
  }, [stack]);
  useEffect(() => {
    clipboardRef.current = clipboard;
  }, [clipboard]);
  useEffect(() => {
    historyRef.current = history;
  }, [history]);
  useEffect(() => {
    historyIndexRef.current = historyIndex;
  }, [historyIndex]);

  // Persist tape to localStorage whenever it changes
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem("pigs_tape", JSON.stringify(tape));
    } catch (error) {
      console.error("Failed to save tape to localStorage:", error);
    }
  }, [tape]);

  // Save state to history
  const saveToHistory = () => {
    const currentState = { x: xRef.current, stack: [...stackRef.current] };
    setHistory((prev) => {
      const newHistory = prev.slice(0, historyIndexRef.current + 1);
      newHistory.push(currentState);
      return newHistory.slice(-50); // Keep last 50 states
    });
    setHistoryIndex((prev) => Math.min(prev + 1, 49));
  };

  // Add entry to calculation tape
  const addToTape = (operation, result) => {
    const entry = {
      timestamp: Date.now(),
      operation,
      result,
    };
    setTape((prev) => [entry, ...prev].slice(0, 100)); // Keep last 100 entries
  };

  // Find the highest non-zero register
  const getHighestNonZeroRegister = () => {
    for (let i = stack.length - 1; i >= 0; i--) {
      if (stack[i] !== "0") {
        return i + 1; // Convert to 1-based register number (R1, R2, etc.)
      }
    }
    return 0; // All registers are zero
  };

  // Get the visible stack slice based on view offset
  const getVisibleStack = () => {
    return stack.slice(stackViewOffset, stackViewOffset + 5);
  };

  // Check if stack needs truncation indicator
  const needsTruncation = () => {
    return getHighestNonZeroRegister() > stackViewOffset + 5;
  };

  return {
    // State
    x,
    setX,
    stack,
    setStack,
    stackViewOffset,
    setStackViewOffset,
    status,
    setStatus,
    clipboard,
    setClipboard,
    history,
    setHistory,
    historyIndex,
    setHistoryIndex,
    tape,
    setTape,
    helpModeActive,
    setHelpModeActive,
    currentHelpText,
    setCurrentHelpText,

    // Refs
    xRef,
    stackRef,
    clipboardRef,
    historyRef,
    historyIndexRef,

    // Helper functions
    saveToHistory,
    addToTape,
    getHighestNonZeroRegister,
    getVisibleStack,
    needsTruncation,
  };
}
