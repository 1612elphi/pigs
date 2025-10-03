"use client";

import React, { useState, useEffect } from "react";
import StackDisplay from "../components/StackDisplay";
import StatusBar from "../components/StatusBar";
import EntryPanel from "../components/EntryPanel";
import TapeDisplay from "../components/TapeDisplay";
import MenuOverlay from "../components/MenuOverlay";
import ConversionMode from "../components/ConversionMode";
import PaperSizesMode from "../components/PaperSizesMode";
import ConstantsMode from "../components/ConstantsMode";
import DeeperMathMode from "../components/DeeperMathMode";
import LittleBitchMode from "../components/LittleBitchMode";
import AboutMode from "../components/AboutMode";
import AspectRatioMode from "../components/AspectRatioMode";
import PercentageMode from "../components/PercentageMode";
import ClockMode from "../components/ClockMode";
import { useCalculatorState } from "../hooks/useCalculatorState";
import { useKeyboardHandlers } from "../hooks/useKeyboardHandlers";

/**
 * PIGS - Opinionated RPN Calculator
 * 
 * PIGS is an opinionated, personal and unmarketable calculator for 
 * graphic designers and everyone who's a weirdo enough to still 
 * use reverse polish notation, but doesn't like the 12C.
 * 
 * PIGS has a beautiful interface and doesn't care what you think.
 * It's not designed to be intuitive, and if you're not used to it,
 * you'll hate it. This is by design.
 * 
 * PIGS doesn't explain itself to you. The help button is mostly there
 * to mock you. It will not get a classic mode, but if you need it, you can 
 * always use little bitch mode. It's in the menu.
 * 
 * PIGS will most likely never be used by anyone other than the author.
 * It is part coding project, part challenge, and part performance art.
 * This is not for you. Go buy a Texas Instruments one.
 * 
 * Key bindings (physical numpad or regular digits):
 *
 * Number Entry
 * - 0..9 and '.' or ',': Append to the current X register (entry buffer).
 *
 * Meta Keys
 * - A (short): Show the TAPE (calculation history)
 * - A (long): While held down, pressing buttons won't execute their actions, but show a little window explaining what they do as long as the A key is held down.
 * - B (short): Undo the last operation.
 * - B (long): Redo the last undone operation.
 * - C (short): Cut the last value into a clipboard
 * - C (long): Paste the clipboard into the X register (appending it)
 * - D (short): Open the menu.
 * - D (very long): Reset the entire system by forcing a hard reload.
 *
 * Advanced Functions and Stack Control
 * - E (short): X^R1.
 * - E (long): X^2.
 * - F (short): Square root of X.
 * - F (long): R1st root of X.
 * - G (short): Invert sign of X (X becomes -X)
 * - H (short): Backspace.
 * - H (long): Clear the X register.
 * - I (short): RPN Swap. Swaps X and R1.
 * - I (long): RPN Roll. While pressed, turning the dial will roll the stack.
 * - J (short): RPN Push. Pushes X onto the stack.
 * - J (long): RPN Pop. Pops X from the stack.
 *
 * Dial Controls
 * - P: Signal triggered when the dial turns counterclockwise.
 * - Q: Signal triggered when the dial turns clockwise.
 * - R: Signal triggered when the dial is clicked.
 *
 * Basic Functions
 * - V: Modulo. X mod R1.
 * - W: Divide. X / R1.
 * - X: Multiply. X * R1.
 * - Y: Subtract. X - R1.
 * - Z: Add. X + R1.
 *
 * Notes:
 * - This is a local-only application intended for a dedicated device, so there is no responsiveness.
 * - We intentionally keep a fixed visual layout and avoid responsive utilities.
 * - Numbers use monospace/tabular figures to prevent jumping during updates.
 */

const MENU_OPTIONS = [
  "Conversion Mode",
  "Paper Sizes",
  "Aspect Ratio",
  "Percentage",
  "Constants Library",
  "Deeper Math",
  "Clock",
  "Little Bitch Mode",
  "About",
];

export default function Home() {
  // Calculator state management
  const calculatorState = useCalculatorState();
  const {
    x,
    setX,
    stack,
    stackViewOffset,
    setStackViewOffset,
    status,
    setStatus,
    clipboard,
    setClipboard,
    tape,
    helpModeActive,
    currentHelpText,
    addToTape,
    saveToHistory,
    getHighestNonZeroRegister,
    getVisibleStack,
    needsTruncation,
  } = calculatorState;

  // UI state
  const [showTape, setShowTape] = useState(false);
  const [rollModeActive, setRollModeActive] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [menuSelection, setMenuSelection] = useState(0);
  const [conversionActive, setConversionActive] = useState(false);
  const [paperSizesActive, setPaperSizesActive] = useState(false);
  const [aspectRatioActive, setAspectRatioActive] = useState(false);
  const [percentageActive, setPercentageActive] = useState(false);
  const [constantsActive, setConstantsActive] = useState(false);
  const [deeperMathActive, setDeeperMathActive] = useState(false);
  const [clockActive, setClockActive] = useState(false);
  const [littleBitchMode, setLittleBitchMode] = useState(false);
  const [aboutActive, setAboutActive] = useState(false);

  // Current time string; local device time is sufficient (no networking).
  const [timeText, setTimeText] = useState(() =>
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  );

  // Idle detection for auto-activating clock
  const lastInteractionRef = React.useRef(Date.now());

  // Keyboard handlers
  const handleHardReset = () => {
    setConversionActive(false);
    setPaperSizesActive(false);
    setAspectRatioActive(false);
    setPercentageActive(false);
    setConstantsActive(false);
    setDeeperMathActive(false);
    setClockActive(false);
    setLittleBitchMode(false);
    setAboutActive(false);
    setShowMenu(false);
    setMenuSelection(0);
  };

  const handleMenuSelect = (option) => {
    if (option === "Conversion Mode") {
      setShowMenu(false);
      setConversionActive(true);
      setStatus("Conversion Mode");
    } else if (option === "Paper Sizes") {
      setShowMenu(false);
      setPaperSizesActive(true);
      setStatus("Paper Sizes");
    } else if (option === "Aspect Ratio") {
      setShowMenu(false);
      setAspectRatioActive(true);
      setStatus("Aspect Ratio");
    } else if (option === "Percentage") {
      setShowMenu(false);
      setPercentageActive(true);
      setStatus("Percentage");
    } else if (option === "Constants Library") {
      setShowMenu(false);
      setConstantsActive(true);
      setStatus("Constants Library");
    } else if (option === "Deeper Math") {
      setShowMenu(false);
      setDeeperMathActive(true);
      setStatus("Deeper Math");
    } else if (option === "Clock") {
      setShowMenu(false);
      setClockActive(true);
      setStatus("Clock");
    } else if (option === "Little Bitch Mode") {
      setShowMenu(false);
      setLittleBitchMode(true);
      setStatus("Little Bitch Mode");
    } else if (option === "About") {
      setShowMenu(false);
      setAboutActive(true);
      setStatus("About PIGS");
    } else {
      setShowMenu(false);
      setStatus(`${option} (coming soon)`);
    }
  };

  const handleConversionCommit = (value) => {
    setX(value);
    setConversionActive(false);
    setStatus(`X ← ${value}`);
  };

  const handlePaperSizeCommit = (value, field = "width") => {
    const valueString = typeof value === "string" ? value : String(value);
    const numeric = Number(valueString);
    const roundedDisplay = Number.isFinite(numeric)
      ? `${(Math.round(numeric * 10) / 10).toFixed(1)} mm`
      : `${valueString} mm`;

    setX(valueString);
    setPaperSizesActive(false);
    const label = field === "height" ? "Height" : "Width";
    setStatus(`X ← ${roundedDisplay} (${label})`);

    const tapeValue = Number.isFinite(numeric) ? numeric : valueString;
    addToTape(`${label} · Paper`, tapeValue);
  };

  const handleConstantCommit = (value, name, isLift = false) => {
    const valueString = typeof value === "string" ? value : String(value);
    setX(valueString);

    if (!isLift) {
      setConstantsActive(false);
    }

    setStatus(`X ← ${name}`);
    addToTape(name, valueString);
  };

  const handleAspectRatioCommit = (value, label) => {
    setX(value);
    setAspectRatioActive(false);
    setStatus(`X ← ${label}`);
    addToTape(label, value);
  };

  const handlePercentageCommit = (value, label) => {
    setX(value);
    setPercentageActive(false);
    setStatus(`X ← ${label}`);
    addToTape(label, value);
  };

  useKeyboardHandlers({
    ...calculatorState,
    showTape,
    setShowTape,
    rollModeActive,
    setRollModeActive,
    showMenu,
    setShowMenu,
    menuSelection,
    setMenuSelection,
    menuOptions: MENU_OPTIONS,
    conversionActive: conversionActive || paperSizesActive || aspectRatioActive || percentageActive || constantsActive || deeperMathActive || clockActive || littleBitchMode,
    onMenuSelect: handleMenuSelect,
    onHardReset: handleHardReset,
  });

  // Keep the time display updated every 15 seconds (coarse is fine for a device UI)
  useEffect(() => {
    const id = setInterval(() => {
      setTimeText(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
    }, 15000);
    return () => clearInterval(id);
  }, []);

  // Track user interaction for idle detection
  useEffect(() => {
    const handleInteraction = () => {
      lastInteractionRef.current = Date.now();
    };

    // Listen for any user input
    window.addEventListener("keydown", handleInteraction);
    window.addEventListener("mousemove", handleInteraction);
    window.addEventListener("click", handleInteraction);

    return () => {
      window.removeEventListener("keydown", handleInteraction);
      window.removeEventListener("mousemove", handleInteraction);
      window.removeEventListener("click", handleInteraction);
    };
  }, []);

  // Check for idle timeout every 10 seconds (non-blocking)
  useEffect(() => {
    const IDLE_TIMEOUT = 5 * 60 * 1000; // 5 minutes in milliseconds

    const checkIdle = setInterval(() => {
      const now = Date.now();
      const timeSinceLastInteraction = now - lastInteractionRef.current;

      // Only activate clock if not already in a mode and idle timeout reached
      const isInAnyMode =
        conversionActive ||
        paperSizesActive ||
        aspectRatioActive ||
        percentageActive ||
        constantsActive ||
        deeperMathActive ||
        clockActive ||
        littleBitchMode ||
        aboutActive ||
        showMenu ||
        showTape;

      if (!isInAnyMode && timeSinceLastInteraction >= IDLE_TIMEOUT) {
        setClockActive(true);
      }
    }, 10000); // Check every 10 seconds

    return () => clearInterval(checkIdle);
  }, [
    conversionActive,
    paperSizesActive,
    aspectRatioActive,
    percentageActive,
    constantsActive,
    deeperMathActive,
    clockActive,
    littleBitchMode,
    aboutActive,
    showMenu,
    showTape,
  ]);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans">
      {/* Status bar */}
      <StatusBar status={status} timeText={timeText} />

      {conversionActive ? (
        <ConversionMode
          isActive={conversionActive}
          onExit={() => {
            setConversionActive(false);
            setStatus("");
          }}
          onHardReset={handleHardReset}
          setStatus={setStatus}
          onShowTape={() => setShowTape(true)}
          onCommit={handleConversionCommit}
        />
      ) : paperSizesActive ? (
        <PaperSizesMode
          isActive={paperSizesActive}
          onExit={() => {
            setPaperSizesActive(false);
            setStatus("");
          }}
          onHardReset={handleHardReset}
          onShowTape={() => setShowTape(true)}
          setStatus={setStatus}
          onCommit={handlePaperSizeCommit}
        />
      ) : aspectRatioActive ? (
        <AspectRatioMode
          isActive={aspectRatioActive}
          onExit={() => {
            setAspectRatioActive(false);
            setStatus("");
          }}
          onHardReset={handleHardReset}
          onShowTape={() => setShowTape(true)}
          setStatus={setStatus}
          onCommit={handleAspectRatioCommit}
        />
      ) : percentageActive ? (
        <PercentageMode
          isActive={percentageActive}
          onExit={() => {
            setPercentageActive(false);
            setStatus("");
          }}
          onHardReset={handleHardReset}
          onShowTape={() => setShowTape(true)}
          setStatus={setStatus}
          onCommit={handlePercentageCommit}
          clipboard={clipboard}
          setClipboard={setClipboard}
        />
      ) : constantsActive ? (
        <ConstantsMode
          isActive={constantsActive}
          onExit={() => {
            setConstantsActive(false);
            setStatus("");
          }}
          onHardReset={handleHardReset}
          onShowTape={() => setShowTape(true)}
          setStatus={setStatus}
          onCommit={handleConstantCommit}
        />
      ) : deeperMathActive ? (
        <DeeperMathMode
          isActive={deeperMathActive}
          onExit={() => {
            setDeeperMathActive(false);
            setStatus("");
          }}
          onHardReset={handleHardReset}
          onShowTape={() => setShowTape(true)}
          setStatus={setStatus}
          x={x}
          stack={stack}
          setX={setX}
          addToTape={addToTape}
          saveToHistory={saveToHistory}
        />
      ) : clockActive ? (
        <ClockMode
          isActive={clockActive}
          onExit={() => {
            setClockActive(false);
            setStatus("");
            lastInteractionRef.current = Date.now(); // Reset idle timer on exit
          }}
        />
      ) : littleBitchMode ? (
        <LittleBitchMode
          isActive={littleBitchMode}
          onExit={() => {
            setLittleBitchMode(false);
            setStatus("");
          }}
          onHardReset={handleHardReset}
          setStatus={setStatus}
        />
      ) : aboutActive ? (
        <AboutMode
          isActive={aboutActive}
          onExit={() => {
            setAboutActive(false);
            setStatus("");
          }}
          onHardReset={handleHardReset}
        />
      ) : showMenu ? (
        <MenuOverlay
          title="Menu"
          helperText="Turn dial · Press dial to select · menu to return"
          options={MENU_OPTIONS}
          selectedIndex={menuSelection}
          isVisible={showMenu}
          onClose={() => setShowMenu(false)}
        />
      ) : (
        <>
          {/* Stack display (R5 .. R1) */}
          <main className="px-6 mt-4">
            <StackDisplay
              visibleStack={getVisibleStack()}
              stackViewOffset={stackViewOffset}
              highestNonZeroRegister={getHighestNonZeroRegister()}
              needsTruncation={needsTruncation()}
            />

            {/* Unified status indicator */}
            <div className="mt-4 text-center h-8 flex items-center justify-center">
              {rollModeActive ? (
                <div className="inline-block px-4 py-2 bg-white/10 rounded-sm text-sm font-bold">
                  ROLL MODE ACTIVE - Use P/Q to roll stack, R to exit
                </div>
              ) : needsTruncation() ? (
                <div className="text-xs font-bold text-white/60 tracking-wider">
                  TRUNCATED. HIGHEST REGISTER: R{getHighestNonZeroRegister()}
                </div>
              ) : stackViewOffset > 0 ? (
                <div className="text-xs text-white/40">
                  ↓ Viewing R{stackViewOffset + 1}-R{stackViewOffset + 5}
                </div>
              ) : null}
            </div>
          </main>

          {/* Entry panel (X register) */}
          <EntryPanel
            x={x}
            helpModeActive={helpModeActive}
            currentHelpText={currentHelpText}
          />
        </>
      )}

      {/* Tape display overlay */}
      <TapeDisplay
        tape={tape}
        isVisible={showTape}
        onClose={() => setShowTape(false)}
      />
    </div>
  );
}
