"use client";

import { useState, useEffect, useCallback } from "react";
import localFont from "next/font/local";

const comicSans = localFont({
  src: "../assets/fonts/comic-sans/comic-sans.ttf",
  variable: "--font-comic-sans",
});

const OPERATIONS = {
  ADD: "+",
  SUBTRACT: "-",
  MULTIPLY: "×",
  DIVIDE: "÷",
};

export default function LittleBitchMode({
  isActive,
  onExit,
  onHardReset,
  setStatus,
}) {
  const [display, setDisplay] = useState("0");
  const [firstNumber, setFirstNumber] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForSecond, setWaitingForSecond] = useState(false);
  const [showFlash, setShowFlash] = useState(false);

  const flashMessage = useCallback(() => {
    setShowFlash(true);
    setTimeout(() => setShowFlash(false), 300);
  }, []);

  const appendDigit = useCallback((digit) => {
    if (display === "0" || waitingForSecond) {
      setDisplay(digit);
      setWaitingForSecond(false);
    } else {
      setDisplay(display + digit);
    }
  }, [display, waitingForSecond]);

  const handleBackspace = useCallback(() => {
    if (display.length <= 1 || display === "0") {
      setDisplay("0");
    } else {
      setDisplay(display.slice(0, -1));
    }
  }, [display]);

  const handleClear = useCallback(() => {
    setDisplay("0");
    setFirstNumber(null);
    setOperation(null);
    setWaitingForSecond(false);
  }, []);

  const calculateResult = useCallback(() => {
    if (firstNumber === null || operation === null) return;

    const secondNumber = parseFloat(display);
    let result;

    switch (operation) {
      case OPERATIONS.ADD:
        result = firstNumber + secondNumber;
        break;
      case OPERATIONS.SUBTRACT:
        result = firstNumber - secondNumber;
        break;
      case OPERATIONS.MULTIPLY:
        result = firstNumber * secondNumber;
        break;
      case OPERATIONS.DIVIDE:
        if (secondNumber === 0) {
          setDisplay("Error");
          setFirstNumber(null);
          setOperation(null);
          return;
        }
        result = firstNumber / secondNumber;
        break;
      default:
        return;
    }

    // Limit to 9 digits like the main calculator
    const resultString = result.toString();
    setDisplay(resultString.length > 12 ? result.toPrecision(9) : resultString);
    setFirstNumber(null);
    setOperation(null);
    setWaitingForSecond(false);
  }, [display, firstNumber, operation]);

  const handleOperation = useCallback((op) => {
    if (firstNumber !== null && operation !== null && !waitingForSecond) {
      // Calculate current operation first
      calculateResult();
    }
    setFirstNumber(parseFloat(display));
    setOperation(op);
    setWaitingForSecond(true);
  }, [display, firstNumber, operation, waitingForSecond, calculateResult]);

  const toggleSign = useCallback(() => {
    if (display === "0") return;
    if (display.startsWith("-")) {
      setDisplay(display.slice(1));
    } else {
      setDisplay("-" + display);
    }
  }, [display]);

  useEffect(() => {
    if (!isActive) return;

    let longPressTimer = null;
    let isLongPress = false;

    const handleKeyDown = (e) => {
      const key = typeof e.key === "string" ? e.key.toLowerCase() : "";

      // D key - exit or hard reset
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

      // Numbers
      if (/^[0-9]$/.test(key)) {
        e.preventDefault();
        appendDigit(key);
        return;
      }

      // Decimal point
      if (key === "." || key === ",") {
        e.preventDefault();
        if (!display.includes(".")) {
          setDisplay(display + ".");
        }
        return;
      }

      // Backspace (H short) or clear (H long)
      if (key === "h" || key === "backspace") {
        e.preventDefault();
        if (!longPressTimer) {
          isLongPress = false;
          longPressTimer = setTimeout(() => {
            isLongPress = true;
            handleClear();
          }, 1000);
        }
        return;
      }

      // Operations
      if (key === "z") {
        e.preventDefault();
        handleOperation(OPERATIONS.ADD);
        return;
      }

      if (key === "y") {
        e.preventDefault();
        handleOperation(OPERATIONS.SUBTRACT);
        return;
      }

      if (key === "x") {
        e.preventDefault();
        handleOperation(OPERATIONS.MULTIPLY);
        return;
      }

      if (key === "w") {
        e.preventDefault();
        handleOperation(OPERATIONS.DIVIDE);
        return;
      }

      // Equals (J or R)
      if (key === "j" || key === "r") {
        e.preventDefault();
        calculateResult();
        return;
      }

      // Sign toggle (G)
      if (key === "g") {
        e.preventDefault();
        toggleSign();
        return;
      }

      // Everything else: flash "don't worry about it :)"
      if (key.length === 1 && /[a-z]/i.test(key)) {
        e.preventDefault();
        flashMessage();
        return;
      }
    };

    const handleKeyUp = (e) => {
      const key = typeof e.key === "string" ? e.key.toLowerCase() : "";

      if (key === "h" || key === "backspace") {
        e.preventDefault();
        if (longPressTimer) {
          clearTimeout(longPressTimer);
          if (!isLongPress) {
            handleBackspace();
          }
          longPressTimer = null;
          isLongPress = false;
        }
        return;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      if (longPressTimer) {
        clearTimeout(longPressTimer);
      }
    };
  }, [isActive, appendDigit, calculateResult, handleBackspace, handleClear, handleOperation, toggleSign, flashMessage, onExit, onHardReset]);

  if (!isActive) return null;

  const displayLines = [];
  if (firstNumber !== null) {
    displayLines.push(firstNumber.toString());
  }
  if (operation !== null) {
    displayLines.push(operation);
  }
  if (firstNumber !== null && operation !== null) {
    displayLines.push(display);
  } else {
    displayLines.push(display);
  }

  return (
    <div
      className={`${comicSans.variable} flex-1 flex flex-col font-[family-name:var(--font-comic-sans)] bg-black`}
    >
      {/* Main display */}
      <main className="flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-4xl">
          <div className="bg-white p-12 min-h-[400px] flex items-center justify-center relative">
            {showFlash ? (
              <div className="text-center w-full">
                <div className="text-black text-6xl">
                  dont worry about it :)
                </div>
              </div>
            ) : (
              <div className="text-center w-full">
                {displayLines.map((line, index) => (
                  <div
                    key={index}
                    className="text-black leading-tight break-words"
                    style={{ fontSize: index === displayLines.length - 1 ? '6rem' : '3rem' }}
                  >
                    {line}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}