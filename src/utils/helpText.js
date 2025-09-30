// Help text for calculator functions
// Note: Key labels are generic as they represent custom keycaps on the device

export const HELP_TEXT = {
  // Number entry
  "0": "Append digit zero to the X register",
  "1": "Append digit one to the X register",
  "2": "Append digit two to the X register",
  "3": "Append digit three to the X register",
  "4": "Append digit four to the X register",
  "5": "Append digit five to the X register",
  "6": "Append digit six to the X register",
  "7": "Append digit seven to the X register",
  "8": "Append digit eight to the X register",
  "9": "Append digit nine to the X register",
  ".": "Decimal point",
  ",": "Decimal separator",

  // Basic arithmetic operations
  "v": "Returns remainder of a divsion between value of X and value of R1",
  "w": "Divides value of X by value of R1",
  "x": "Multiplies value of X by value of R1",
  "y": "Subtracts value of R1 from value of X",
  "z": "Adds value of R1 to value of X",

  // Advanced mathematical functions
  "e": "Power function. Short press squares value in X, long press raises X to power of R1",
  "f": "Root function. Short press takes square root of X, long press takes R1th root of X",
  "g": "Change sign of value in register X",

  // Stack control
  "h": "Remove last digit from X. Long press to clear value of register X",
  "i": "Swap registers X and R1. Hold to roll values of the R registers",
  "j": "Push current value of X to the stack as register R1. Hold to pop X register (remove from stack and shift down)",

  // Meta functions
  "a": "Press to show calculation tape. Hold to show help",
  "b": "Press to undo last operation. Hold to redo last undone operation",
  "c": "Press to lift last value into pile. Hold to drop topmost value from pile",
  "d": "Press to open the root menu",

  // Dial controls
  "p": "Dial counterclockwise (roll stack or scroll view)",
  "q": "Dial clockwise (roll stack or scroll view)",
  "r": "Dial click (context sensitive)",

  // Escape for tape
  "Escape": "Close tape display"
};

// Get help text for a key, with fallback
export const getHelpText = (key) => {
  const normalizedKey = key.toLowerCase();
  return HELP_TEXT[normalizedKey] || `Function: ${key.toUpperCase()}`;
};
