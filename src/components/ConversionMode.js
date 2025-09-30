"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import MenuOverlay from "./MenuOverlay";
import ConversionValueBox from "./ConversionValueBox";
import {
  conversionCategories,
  convertMeasurement,
  formatConvertedValue,
  sanitizeNumericString,
  canConvertString,
} from "../utils/conversions";

const STAGES = {
  CATEGORY: "category",
  FROM: "from",
  TO: "to",
  INPUT: "input",
};

const LONG_PRESS_DURATION = 1000;

const wrapIndex = (index, length) => {
  if (length === 0) return 0;
  return (index + length) % length;
};

const parseNumericInput = (raw) => {
  if (typeof raw !== "string") return null;
  const normalized = sanitizeNumericString(raw)
    .replace(/[\u00A0\s]/g, "")
    .replace(/[^0-9+\-eE.]/g, "");

  if (normalized === "" || normalized === "-" || normalized === "+") return null;

  const numeric = Number(normalized);
  return Number.isFinite(numeric) ? numeric : null;
};

export default function ConversionMode({
  isActive,
  onExit,
  onHardReset,
  setStatus,
  onShowTape,
  onCommit,
}) {
  const [stage, setStage] = useState(STAGES.CATEGORY);
  const [menuCursor, setMenuCursor] = useState(0);
  const [categoryIndex, setCategoryIndex] = useState(0);
  const [fromIndex, setFromIndex] = useState(0);
  const [toIndex, setToIndex] = useState(1);
  const [activeField, setActiveField] = useState("from");
  const [values, setValues] = useState({ from: "1", to: "" });

  const longPressRef = useRef({ timer: null, triggered: false });
  const tapePressRef = useRef(false);

  const category = conversionCategories[categoryIndex] ?? conversionCategories[0];
  const units = useMemo(() => category?.units ?? [], [category]);
  const fromUnit = units[fromIndex] ?? units[0];
  const toUnit = units[toIndex] ?? units[Math.min(1, units.length - 1)] ?? units[0];

  const optionsForStage = useMemo(() => {
    switch (stage) {
      case STAGES.CATEGORY:
        return conversionCategories.map((item) => item.label);
      case STAGES.FROM:
        return units.map((item) => `${item.label} (${item.symbol || item.id})`);
      case STAGES.TO:
        return units.map((item) => `${item.label} (${item.symbol || item.id})`);
      default:
        return [];
    }
  }, [stage, units]);

  useEffect(() => {
    if (!isActive) return;

    if (stage === STAGES.CATEGORY) {
      setMenuCursor(categoryIndex);
      setStatus?.("Select conversion category");
    } else if (stage === STAGES.FROM) {
      setMenuCursor(fromIndex);
      setStatus?.(`From unit: ${fromUnit?.label ?? ""}`);
    } else if (stage === STAGES.TO) {
      setMenuCursor(toIndex);
      setStatus?.(`To unit: ${toUnit?.label ?? ""}`);
    } else if (stage === STAGES.INPUT) {
      const label = `${fromUnit?.label ?? ""} → ${toUnit?.label ?? ""}`;
      setStatus?.(`Converting ${label}`);
    }
  }, [stage, categoryIndex, fromIndex, toIndex, fromUnit, toUnit, isActive, setStatus]);

  useEffect(() => {
    if (!isActive) return;
    if (stage !== STAGES.INPUT) return;

    const baseString = values.from === "" ? "0" : values.from;
    const numericValue = Number(baseString);
    if (!Number.isFinite(numericValue)) return;

    const converted = convertMeasurement(
      category.id,
      fromUnit.id,
      toUnit.id,
      numericValue,
    );

    setValues((prev) => {
      const nextTo = formatConvertedValue(converted);
      if (prev.to === nextTo) return prev;
      return {
        ...prev,
        to: nextTo,
      };
    });
  }, [stage, category, fromUnit, toUnit, values.from, isActive]);

  useEffect(() => {
    if (!isActive) return;

    const handleStageSelection = (direction) => {
      setMenuCursor((prev) => wrapIndex(prev + direction, optionsForStage.length));
    };

    const confirmSelection = () => {
      if (stage === STAGES.CATEGORY) {
        setCategoryIndex(menuCursor);
        setFromIndex(0);
        setToIndex(Math.min(1, (conversionCategories[menuCursor]?.units.length ?? 1) - 1));
        setStage(STAGES.FROM);
      } else if (stage === STAGES.FROM) {
        setFromIndex(menuCursor);
        if (menuCursor === toIndex) {
          setToIndex(wrapIndex(menuCursor + 1, units.length));
        }
        setStage(STAGES.TO);
      } else if (stage === STAGES.TO) {
        setToIndex(menuCursor);
        setStage(STAGES.INPUT);
        setActiveField("from");
      }
    };

    const exitOrBack = () => {
      if (stage === STAGES.CATEGORY) {
        onExit?.();
      } else if (stage === STAGES.FROM) {
        setStage(STAGES.CATEGORY);
      } else if (stage === STAGES.TO) {
        setStage(STAGES.FROM);
      } else if (stage === STAGES.INPUT) {
        setStage(STAGES.TO);
      }
    };

    const applyEdit = (transform) => {
      setValues((prev) => {
        const field = activeField;
        const otherField = field === "from" ? "to" : "from";
        const current = prev[field];
        const nextValue = transform(current);
        let nextOther = prev[otherField];

        const sanitized = sanitizeNumericString(nextValue);
        if (sanitized === "" || sanitized === "-" || sanitized === "-0" || sanitized === "-0.") {
          return {
            ...prev,
            [field]: nextValue,
            [otherField]: "",
          };
        }

        if (canConvertString(sanitized)) {
          const numeric = Number(sanitized);
          const converted =
            field === "from"
              ? convertMeasurement(category.id, fromUnit.id, toUnit.id, numeric)
              : convertMeasurement(category.id, toUnit.id, fromUnit.id, numeric);

          nextOther = formatConvertedValue(converted);
        } else {
          nextOther = "—";
        }

        return {
          ...prev,
          [field]: nextValue,
          [otherField]: nextOther,
        };
      });
    };

    const toggleActiveField = () => {
      setActiveField((prev) => (prev === "from" ? "to" : "from"));
    };

    const commitActiveValue = () => {
      if (!onCommit) return;

      let numeric = null;

      if (activeField === "from") {
        numeric = parseNumericInput(values.from);
      } else {
        numeric = parseNumericInput(values.to);
        if (numeric === null) {
          const source = parseNumericInput(values.from);
          if (source !== null) {
            const computed = convertMeasurement(
              category.id,
              fromUnit.id,
              toUnit.id,
              source,
            );
            numeric = Number.isFinite(computed) ? computed : null;
          }
        }
      }

      if (numeric === null) return;

      onCommit(String(numeric));
    };

    const startLongPress = () => {
      longPressRef.current.triggered = false;
      if (longPressRef.current.timer) clearTimeout(longPressRef.current.timer);
      longPressRef.current.timer = setTimeout(() => {
        longPressRef.current.triggered = true;
        onHardReset?.();
        setStatus?.("System reset");
      }, LONG_PRESS_DURATION);
    };

    const cancelLongPress = () => {
      if (longPressRef.current.timer) {
        clearTimeout(longPressRef.current.timer);
        longPressRef.current.timer = null;
      }
    };

    const handleKeyDown = (e) => {
      const key = e.key.toLowerCase();

      if (key === "d") {
        if (!longPressRef.current.timer) startLongPress();
        e.preventDefault();
        return;
      }

      if (key === "a") {
        e.preventDefault();
        tapePressRef.current = true;
        return;
      }

      if (stage !== STAGES.INPUT) {
        if (key === "p") {
          e.preventDefault();
          handleStageSelection(-1);
          return;
        }
        if (key === "q") {
          e.preventDefault();
          handleStageSelection(1);
          return;
        }
        if (key === "r" || key === "enter") {
          e.preventDefault();
          confirmSelection();
          return;
        }
        if (key === "escape") {
          e.preventDefault();
          exitOrBack();
          return;
        }
        return;
      }

      // Input stage controls
      if (key === "p" || key === "q") {
        e.preventDefault();
        toggleActiveField();
        return;
      }

      if (key === "i") {
        e.preventDefault();
        toggleActiveField();
        return;
      }

      if (key === "r") {
        e.preventDefault();
        if (activeField === "from") {
          setStage(STAGES.FROM);
          setMenuCursor(fromIndex);
        } else {
          setStage(STAGES.TO);
          setMenuCursor(toIndex);
        }
        return;
      }

      if (key === "escape") {
        e.preventDefault();
        setStage(STAGES.TO);
        return;
      }

      if (key === "j") {
        if (e.repeat) return;
        e.preventDefault();
        commitActiveValue();
        return;
      }

      if (/^\d$/.test(key)) {
        e.preventDefault();
        applyEdit((current) => {
          if (current === "0") return key;
          if (current === "-0") return `-${key}`;
          return `${current}${key}`;
        });
        return;
      }

      if (key === "." || key === ",") {
        e.preventDefault();
        applyEdit((current) => {
          if (current.includes(".")) return current;
          if (current === "" || current === "-") return `${current}0.`;
          return `${current}.`;
        });
        return;
      }

      if (key === "backspace" || key === "h") {
        e.preventDefault();
        applyEdit((current) => {
          if (current.length <= 1) return "0";
          if (current === "-0") return "0";
          const next = current.slice(0, -1);
          return next === "-" ? "0" : next;
        });
        return;
      }

      if (key === "delete") {
        e.preventDefault();
        applyEdit(() => "0");
        return;
      }

      if (key === "-" || key === "g") {
        e.preventDefault();
        applyEdit((current) => {
          if (current.startsWith("-")) {
            return current.slice(1) || "0";
          }
          return current === "0" ? "-0" : `-${current}`;
        });
      }
    };

    const handleKeyUp = (e) => {
      const key = e.key.toLowerCase();

      if (key === "d") {
        e.preventDefault();
        const wasTriggered = longPressRef.current.triggered;
        cancelLongPress();
        if (!wasTriggered) {
          onExit?.();
        }
        return;
      }

      if (key === "a") {
        e.preventDefault();
        if (tapePressRef.current) {
          tapePressRef.current = false;
          onShowTape?.();
          setStatus?.("");
        }
        return;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      cancelLongPress();
      tapePressRef.current = false;
    };
  }, [
    isActive,
    stage,
    optionsForStage.length,
    menuCursor,
    fromIndex,
    toIndex,
    activeField,
    units,
    category,
    fromUnit,
    toUnit,
    onExit,
    onHardReset,
    onShowTape,
    onCommit,
    values,
    setStatus,
  ]);

  if (!isActive) return null;

  if (stage !== STAGES.INPUT) {
    const titles = {
      [STAGES.CATEGORY]: "Conversion Mode",
      [STAGES.FROM]: "Select From Unit",
      [STAGES.TO]: "Select To Unit",
    };

    const helpers = {
      [STAGES.CATEGORY]: "Turn dial · Press dial to select · menu to return",
      [STAGES.FROM]: "Choose source unit · Turn dial · Press dial to select",
      [STAGES.TO]: "Choose target unit · Turn dial · Press dial to select",
    };

    return (
      <MenuOverlay
        title={titles[stage]}
        helperText={helpers[stage]}
        options={optionsForStage}
        selectedIndex={menuCursor}
        isVisible
        onClose={onExit}
      />
    );
  }

  const helperText =
    activeField === "from"
      ? "Editing source value · SWAP to switch field · PRESS DIAL change source unit · PUSH TO PUSH TO STACK · MENU to exit"
      : "Editing target value · SWAP to switch field · PRESS DIAL change source unit · PUSH TO PUSH TO STACK · MENU to exit";

  return (
    <div className="flex-1 px-6 pb-6 mt-4 flex flex-col gap-6">
      <div className="bg-white/5 backdrop-blur-sm px-6 py-5 border border-white/10">
        <div className="text-xs uppercase tracking-[0.24em] text-white/60">Conversion Mode</div>
        <div className="mt-2 text-2xl font-extrabold text-white">{category.label}</div>
        <div className="mt-3 text-[11px] uppercase tracking-[0.24em] text-white/40">
          {helperText}
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <ConversionValueBox
          label={fromUnit.label}
          symbol={fromUnit.symbol}
          value={values.from}
          isActive={activeField === "from"}
        />
        <ConversionValueBox
          label={toUnit.label}
          symbol={toUnit.symbol}
          value={values.to}
          isActive={activeField === "to"}
        />
      </div>
    </div>
  );
}
