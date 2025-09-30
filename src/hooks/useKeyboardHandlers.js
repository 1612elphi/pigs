"use client";

import { useEffect, useRef, useCallback } from "react";
import {
  performBasicOperation,
  performAdvancedOperation,
  performStackOperation,
  pushToStack,
  popFromStack,
  rollStack,
  normalizeDecimalKey,
  appendToX,
} from "../utils/calculatorOperations";
import { getHelpText } from "../utils/helpText";

export function useKeyboardHandlers({
  x,
  setX,
  stack,
  setStack,
  stackViewOffset,
  setStackViewOffset,
  setStatus,
  clipboard,
  setClipboard,
  history,
  setHistory,
  historyIndex,
  setHistoryIndex,
  xRef,
  stackRef,
  clipboardRef,
  historyRef,
  historyIndexRef,
  saveToHistory,
  addToTape,
  getHighestNonZeroRegister,
  showTape,
  setShowTape,
  rollModeActive,
  setRollModeActive,
  showMenu,
  setShowMenu,
  menuSelection,
  setMenuSelection,
  menuOptions = [],
  conversionActive,
  onMenuSelect,
  onHardReset,
  helpModeActive,
  setHelpModeActive,
  currentHelpText,
  setCurrentHelpText,
}) {
  // Track key press states and timers
  const keyPressStates = useRef({});
  const longPressTimers = useRef({});
  const executedLongPress = useRef({});
  const LONG_PRESS_MS = 200; // Long-press threshold in milliseconds

  const clearAllLongPressTimers = useCallback(() => {
    Object.values(longPressTimers.current).forEach((timer) => {
      clearTimeout(timer);
    });
    longPressTimers.current = {};
  }, []);

  // Execute operation and handle results
  const executeOperation = useCallback(
    (operationFunc, ...args) => {
      const result = operationFunc(...args);

      if (result.error) {
        setStatus(`Error: ${result.error}`);
        return;
      }

      if (result.newX !== undefined) setX(result.newX);
      if (result.newStack) setStack(result.newStack);
      if (result.statusMessage) setStatus(result.statusMessage);
      if (result.operation) addToTape(result.operation, result.newX || x);
    },
    [addToTape, setStack, setStatus, setX, x],
  );

  // Meta operations
  const performMetaOperation = useCallback((operation) => {
    switch (operation) {
      case "undo": // B short
        if (historyIndexRef.current > 0) {
          const prevState = historyRef.current[historyIndexRef.current - 1];
          setX(prevState.x);
          setStack(prevState.stack);
          setHistoryIndex((prev) => prev - 1);
          setStatus("Undone");
        } else {
          setStatus("Nothing to undo");
        }
        break;
      case "redo": // B long
        if (historyIndexRef.current < historyRef.current.length - 1) {
          const nextState = historyRef.current[historyIndexRef.current + 1];
          setX(nextState.x);
          setStack(nextState.stack);
          setHistoryIndex((prev) => prev + 1);
          setStatus("Redone");
        } else {
          setStatus("Nothing to redo");
        }
        break;
      case "cut": // C short
        const currentX = xRef.current === "" ? "0" : xRef.current;
        setClipboard(currentX);
        setX("0");
        setStatus(`Cut ${currentX} to clipboard`);
        break;
      case "paste": // C long
        const currentClipboard = clipboardRef.current;
        setX((prev) => {
          const result =
            prev === "0" ? currentClipboard : prev + currentClipboard;
          setStatus(`Pasted ${currentClipboard} from clipboard`);
          return result;
        });
        break;
      case "reset": // D very long
        setX("0");
        setStack(["0", "0", "0", "0", "0"]);
        setHistory([]);
        setHistoryIndex(-1);
        setClipboard("0");
        setShowTape(false);
        setShowMenu(false);
        setMenuSelection(0);
        onHardReset?.();
        setStatus("System reset");
        break;
    }
  }, [
    clipboardRef,
    historyIndexRef,
    historyRef,
    onHardReset,
    setClipboard,
    setHistory,
    setHistoryIndex,
    setMenuSelection,
    setShowMenu,
    setShowTape,
    setStack,
    setStatus,
    setX,
    xRef,
  ]);

  // Dial operations
  const handleDialOperation = useCallback(
    (
      direction,
      stackViewOffset,
      setStackViewOffset,
      getHighestNonZeroRegister,
    ) => {
      if (rollModeActive) {
        saveToHistory();
        executeOperation(rollStack, stackRef.current, direction);
      } else {
        // Stack scrolling when not in roll mode
        const highestRegister = getHighestNonZeroRegister();
        const maxViewOffset = Math.max(0, highestRegister - 5);

        if (direction > 0) {
          // Scroll up (show higher registers)
          if (stackViewOffset < maxViewOffset) {
            const newOffset = Math.min(stackViewOffset + 1, maxViewOffset);
            setStackViewOffset(newOffset);
            setStatus(`Scrolled to R${newOffset + 1}-R${newOffset + 5}`);
          } else {
            setStatus("Already at highest registers");
          }
        } else {
          // Scroll down (show lower registers)
          if (stackViewOffset > 0) {
            const newOffset = Math.max(stackViewOffset - 1, 0);
            setStackViewOffset(newOffset);
            setStatus(`Scrolled to R${newOffset + 1}-R${newOffset + 5}`);
          } else {
            setStatus("Already at lowest registers");
          }
        }
      }
    },
    [
      executeOperation,
      rollModeActive,
      saveToHistory,
      setStatus,
      stackRef,
    ],
  );

  const handleDialClick = useCallback(() => {
    if (showMenu) {
      const selectedOption = menuOptions?.[menuSelection];
      if (selectedOption) {
        onMenuSelect?.(selectedOption);
      }
      return;
    }

    if (conversionActive) return;

    setStatus("Dial clicked");
  }, [
    conversionActive,
    menuOptions,
    menuSelection,
    onMenuSelect,
    setStatus,
    showMenu,
  ]);

  // Execute long press operations immediately when timer elapses
  const executeLongPressOperation = useCallback(
    (key) => {
      executedLongPress.current[key] = true;

      switch (key) {
        case "j":
          saveToHistory();
        executeOperation(popFromStack, stackRef.current);
        break;
      case "e":
        saveToHistory();
        executeOperation(
          performAdvancedOperation,
          xRef.current,
          stackRef.current,
          "square",
        );
        break;
      case "f":
        saveToHistory();
        executeOperation(
          performAdvancedOperation,
          xRef.current,
          stackRef.current,
          "root",
        );
        break;
      case "h":
        executeOperation(
          performStackOperation,
          xRef.current,
          stackRef.current,
          "clear",
        );
        break;
      case "i":
        setRollModeActive(true);
        setStatus("Roll mode active - use dial to roll stack");
        break;
      case "b":
        performMetaOperation("redo");
        break;
      case "c":
        performMetaOperation("paste");
        break;
        case "a":
          setHelpModeActive(true);
          setCurrentHelpText("Press any key for help");
          setStatus("Help mode active");
          break;
      }
    },
    [
      executeOperation,
      performMetaOperation,
      saveToHistory,
      setCurrentHelpText,
      setHelpModeActive,
      setRollModeActive,
      setStatus,
      stackRef,
      xRef,
    ],
  );

  useEffect(() => {
    if (conversionActive) {
      clearAllLongPressTimers();
      return;
    }

    const handleKeyDown = (e) => {
      const key = e.key.toLowerCase();

      // Ignore modifier combos to avoid conflicting with system shortcuts
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      // If tape is showing, only allow A or Escape to close it
      if (showTape) {
        if (key === "a" || e.key === "Escape") {
          e.preventDefault();
          setShowTape(false);
        }
        return;
      }

      if (showMenu) {
        if (key === "d") {
          // Allow normal key handling for menu button (short vs very long)
        } else if (key === "r" || key === "enter") {
          e.preventDefault();
          const selectedOption = menuOptions?.[menuSelection];
          if (selectedOption) {
            onMenuSelect?.(selectedOption);
          }
          return;
        } else if (key === "escape") {
          e.preventDefault();
          setShowMenu(false);
          setStatus("");
          return;
        } else if (key === "p" || key === "q") {
          e.preventDefault();
          const direction = key === "p" ? -1 : 1;
          setMenuSelection((prev) => {
            if (!menuOptions || menuOptions.length === 0) {
              return prev;
            }
            const next = (prev + direction + menuOptions.length) % menuOptions.length;
            if (next !== prev) {
              setStatus(`Menu: ${menuOptions[next]}`);
            }
            return next;
          });
          return;
        } else {
          e.preventDefault();
          return;
        }
      }

      // If help mode is active, show help text for any key press
      if (helpModeActive && key !== "a") {
        e.preventDefault();
        const helpText = getHelpText(e.key);
        setCurrentHelpText(helpText);
        return;
      }

      // Accept digits 0-9 from either the top row or numpad
      if (/^\d$/.test(e.key)) {
        e.preventDefault();
        setX((prev) => appendToX(prev, e.key));
        return;
      }

      // Decimal separator '.' or ',' (both accepted)
      if (e.key === "." || e.key === ",") {
        e.preventDefault();
        setX((prev) => appendToX(prev, normalizeDecimalKey(e.key)));
        return;
      }

      // Handle keys with short/long press variants
      if (
        !e.repeat &&
        ["j", "e", "f", "h", "i", "b", "c", "d", "a"].includes(key)
      ) {
        e.preventDefault();
        keyPressStates.current[key] = performance.now();
        executedLongPress.current[key] = false;

        // Set up timer for long press
        longPressTimers.current[key] = setTimeout(() => {
          executeLongPressOperation(key);
        }, LONG_PRESS_MS);

        // Special case for 'D' - very long press timer
        if (key === "d") {
          longPressTimers.current[key + "_very"] = setTimeout(() => {
            if (!executedLongPress.current[key]) {
              executedLongPress.current[key] = true;
              performMetaOperation("reset");
            }
          }, 1000);
        }

        return;
      }

      // Basic arithmetic operations (immediate execution)
      if (key === "v") {
        // Modulo
        e.preventDefault();
        saveToHistory();
        executeOperation(performBasicOperation, x, stack, "modulo");
      } else if (key === "w") {
        // Divide
        e.preventDefault();
        saveToHistory();
        executeOperation(performBasicOperation, x, stack, "divide");
      } else if (key === "x") {
        // Multiply
        e.preventDefault();
        saveToHistory();
        executeOperation(performBasicOperation, x, stack, "multiply");
      } else if (key === "y") {
        // Subtract
        e.preventDefault();
        saveToHistory();
        executeOperation(performBasicOperation, x, stack, "subtract");
      } else if (key === "z") {
        // Add
        e.preventDefault();
        saveToHistory();
        executeOperation(performBasicOperation, x, stack, "add");
      } else if (key === "g") {
        // Negate
        e.preventDefault();
        saveToHistory();
        executeOperation(performAdvancedOperation, x, stack, "negate");
      } else if (key === "p") {
        // Dial counterclockwise
        e.preventDefault();
        handleDialOperation(
          -1,
          stackViewOffset,
          setStackViewOffset,
          getHighestNonZeroRegister,
        );
      } else if (key === "q") {
        // Dial clockwise
        e.preventDefault();
        handleDialOperation(
          1,
          stackViewOffset,
          setStackViewOffset,
          getHighestNonZeroRegister,
        );
      } else if (key === "r") {
        // Dial click
        e.preventDefault();
        handleDialClick();
      }
    };

    const handleKeyUp = (e) => {
      const key = e.key.toLowerCase();
      const startTime = keyPressStates.current[key];

      if (!startTime) return;

      e.preventDefault();

      // Clear timers
      if (longPressTimers.current[key]) {
        clearTimeout(longPressTimers.current[key]);
        delete longPressTimers.current[key];
      }
      if (longPressTimers.current[key + "_very"]) {
        clearTimeout(longPressTimers.current[key + "_very"]);
        delete longPressTimers.current[key + "_very"];
      }

      // Special handling for I key - exit roll mode when released
      if (key === "i") {
        setRollModeActive(false);
        if (!executedLongPress.current[key]) {
          // Short press - execute swap
          saveToHistory();
          executeOperation(
            performStackOperation,
            xRef.current,
            stackRef.current,
            "swap",
          );
        }
        setStatus("");
      }

      // Special handling for A key - exit help mode when released
      else if (key === "a") {
        setHelpModeActive(false);
        setCurrentHelpText("");
        if (!executedLongPress.current[key]) {
          // Short press - show tape
          setShowTape(true);
        }
        setStatus("");
      }

      // Handle short press operations only if long press wasn't executed
      else if (!executedLongPress.current[key]) {
        switch (key) {
          case "j":
            saveToHistory();
            executeOperation(pushToStack, xRef.current, stackRef.current);
            break;
          case "e":
            saveToHistory();
            executeOperation(
              performAdvancedOperation,
              xRef.current,
              stackRef.current,
              "power",
            );
            break;
          case "f":
            saveToHistory();
            executeOperation(
              performAdvancedOperation,
              xRef.current,
              stackRef.current,
              "sqrt",
            );
            break;
          case "h":
            executeOperation(
              performStackOperation,
              xRef.current,
              stackRef.current,
              "backspace",
            );
            break;
          case "b":
            performMetaOperation("undo");
            break;
          case "c":
            performMetaOperation("cut");
            break;
          case "d":
            if (showMenu) {
              setShowMenu(false);
              setStatus("");
            } else {
              setShowTape(false);
              setShowMenu(true);
              setMenuSelection(0);
              if (menuOptions && menuOptions.length > 0) {
                setStatus(`Menu: ${menuOptions[0]}`);
              }
            }
            break;
        }
      }

      // Clean up state
      delete keyPressStates.current[key];
      delete executedLongPress.current[key];
    };

    window.addEventListener("keydown", handleKeyDown, { capture: false });
    window.addEventListener("keyup", handleKeyUp, { capture: false });

    return () => {
      window.removeEventListener("keydown", handleKeyDown, { capture: false });
      window.removeEventListener("keyup", handleKeyUp, { capture: false });

      clearAllLongPressTimers();
    };
  }, [
    x,
    stack,
    showTape,
    rollModeActive,
    showMenu,
    conversionActive,
    menuOptions,
    menuSelection,
    onMenuSelect,
    helpModeActive,
    clearAllLongPressTimers,
    setCurrentHelpText,
    setHelpModeActive,
    setMenuSelection,
    setRollModeActive,
    setShowMenu,
    setShowTape,
    setStackViewOffset,
    setStatus,
    setX,
    saveToHistory,
    executeOperation,
    performMetaOperation,
    getHighestNonZeroRegister,
    handleDialOperation,
    handleDialClick,
    executeLongPressOperation,
    stackViewOffset,
    xRef,
    stackRef,
  ]);

  return {
    executeOperation,
    performMetaOperation,
    handleDialOperation,
    handleDialClick,
  };
}
