import { formatToMaxDigits } from "./formatNumber";

// Basic arithmetic operations
export const performBasicOperation = (x, stack, operation) => {
  const xVal = parseFloat(x === "" ? "0" : x);
  const r1Val = parseFloat(stack[0]);
  let result;
  let statusMessage;

  switch (operation) {
    case "add": // Z key
      result = xVal + r1Val;
      statusMessage = `${xVal} + ${r1Val} = ${result}`;
      break;
    case "subtract": // Y key
      result = r1Val - xVal;
      statusMessage = `${r1Val} - ${xVal} = ${result}`;
      break;
    case "multiply": // X key
      result = xVal * r1Val;
      statusMessage = `${xVal} × ${r1Val} = ${result}`;
      break;
    case "divide": // W key
      if (xVal === 0) {
        return { error: "Division by zero" };
      }
      result = r1Val / xVal;
      statusMessage = `${r1Val} ÷ ${xVal} = ${result}`;
      break;
    case "modulo": // V key
      if (xVal === 0) {
        return { error: "Modulo by zero" };
      }
      result = r1Val % xVal;
      statusMessage = `${r1Val} mod ${xVal} = ${result}`;
      break;
    default:
      return { error: "Unknown operation" };
  }

  // Pop R1 off the stack and put result in X
  const newStack = [...stack.slice(1), "0"];

  return {
    newX: formatToMaxDigits(result),
    newStack,
    statusMessage,
    operation: statusMessage,
  };
};

// Advanced mathematical functions
export const performAdvancedOperation = (x, stack, operation) => {
  const xVal = parseFloat(x === "" ? "0" : x);
  const r1Val = parseFloat(stack[0]);
  let result;
  let statusMessage;
  let newStack = [...stack];

  switch (operation) {
    case "power": // E short - X^R1
      result = Math.pow(xVal, r1Val);
      statusMessage = `${xVal}^${r1Val} = ${result}`;
      // Pop R1 off the stack
      newStack = [...stack.slice(1), "0"];
      break;
    case "square": // E long - X^2
      result = Math.pow(xVal, 2);
      statusMessage = `${xVal}² = ${result}`;
      break;
    case "sqrt": // F short - Square root of X
      if (xVal < 0) {
        return { error: "Square root of negative number" };
      }
      result = Math.sqrt(xVal);
      statusMessage = `√${xVal} = ${result}`;
      break;
    case "root": // F long - R1st root of X
      if (r1Val === 0) {
        return { error: "Root by zero" };
      }
      result = Math.pow(xVal, 1 / r1Val);
      statusMessage = `${r1Val}√${xVal} = ${result}`;
      // Pop R1 off the stack
      newStack = [...stack.slice(1), "0"];
      break;
    case "negate": // G short - Invert sign of X
      result = -xVal;
      statusMessage = `-${xVal} = ${result}`;
      break;
    default:
      return { error: "Unknown operation" };
  }

  return {
    newX: formatToMaxDigits(result),
    newStack,
    statusMessage,
    operation: statusMessage,
  };
};

// Stack control operations
export const performStackOperation = (x, stack, operation) => {
  let newX = x;
  let newStack = [...stack];
  let statusMessage;

  switch (operation) {
    case "swap": // I short - Swap X and R1
      const tempX = x;
      const tempR1 = stack[0];
      newX = tempR1;
      newStack = [tempX === "" ? "0" : tempX, ...stack.slice(1)];
      statusMessage = "Swapped X and R1";
      break;
    case "backspace": // H short - Backspace
      if (x.length <= 1) {
        newX = "0";
      } else {
        newX = x.slice(0, -1);
      }
      statusMessage = "Backspace";
      break;
    case "clear": // H long - Clear X register
      newX = "0";
      statusMessage = "Cleared X";
      break;
    default:
      return { error: "Unknown stack operation" };
  }

  return {
    newX,
    newStack,
    statusMessage,
    operation: statusMessage,
  };
};

// Push/Pop operations
export const pushToStack = (x, stack) => {
  const val = x === "" ? "0" : x;
  const newStack = [val, ...stack.slice(0, -1)]; // Shift everything up, last element drops off

  return {
    newX: "0",
    newStack,
    statusMessage: `Pushed ${val} to stack`,
    operation: `Push ${val}`,
  };
};

export const popFromStack = (stack) => {
  const newX = stack[0] ?? "0";
  const newStack = [...stack.slice(1), "0"]; // Shift everything down, add 0 at end

  return {
    newX,
    newStack,
    statusMessage: `Popped ${newX}`,
    operation: `Pop ${newX}`,
  };
};

// Utility functions
export const normalizeDecimalKey = (key) => (key === "," ? "." : key);

export const rollStack = (stack, direction) => {
  let newStack;
  let statusMessage;

  if (direction > 0) {
    // Clockwise: R5->R4, R4->R3, R3->R2, R2->R1, R1->R5
    newStack = [stack[4], stack[0], stack[1], stack[2], stack[3]];
    statusMessage = "Rolled stack clockwise";
  } else {
    // Counterclockwise: R1->R2, R2->R3, R3->R4, R4->R5, R5->R1
    newStack = [stack[1], stack[2], stack[3], stack[4], stack[0]];
    statusMessage = "Rolled stack counterclockwise";
  }

  return {
    newStack,
    statusMessage,
    operation: statusMessage,
  };
};

export const appendToX = (x, ch) => {
  if (ch === ".") {
    // If there's already a decimal point, ignore
    if (x.includes(".")) return x;
    // If X is currently "0" and we type '.', turn into '0.' (typical calculator behavior)
    return x === "" ? "0." : x + ".";
  }

  // Append digit
  if (/^\d$/.test(ch)) {
    if (x === "0") return ch; // replace leading zero
    return x + ch;
  }

  return x;
};
