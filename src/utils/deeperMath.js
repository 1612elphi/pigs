/**
 * Deeper Math operations
 * Advanced mathematical functions for the mathematically inclined
 */

export const deeperMathOperations = [
  // Row 1
  {
    id: "reciprocal",
    label: "1/X",
    description: "Reciprocal. Returns the multiplicative inverse of X.",
    operation: (x) => 1 / x,
  },
  {
    id: "power-of-10",
    label: "10^X",
    description: "Power of 10. Raises 10 to the power of X.",
    operation: (x) => Math.pow(10, x),
  },
  {
    id: "exp",
    label: "E^X",
    description: "Exponential function. Raises Euler's number e to the power of X.",
    operation: (x) => Math.exp(x),
  },
  {
    id: "square",
    label: "X^2",
    description: "Square. Returns X multiplied by itself.",
    operation: (x) => x * x,
  },

  // Row 2
  {
    id: "sin",
    label: "SIN",
    description: "Sine. Trigonometric sine function. Input in radians.",
    operation: (x) => Math.sin(x),
  },
  {
    id: "arcsin",
    label: "ARCSIN",
    description: "Arcsine. Inverse sine function. Returns angle in radians.",
    operation: (x) => Math.asin(x),
  },
  {
    id: "sinh",
    label: "SINH",
    description: "Hyperbolic sine function. Defined as (e^x - e^-x) / 2.",
    operation: (x) => Math.sinh(x),
  },
  {
    id: "log10",
    label: "LOG 10",
    description: "Common logarithm. Base-10 logarithm of X.",
    operation: (x) => Math.log10(x),
  },

  // Row 3
  {
    id: "cos",
    label: "COS",
    description: "Cosine. Trigonometric cosine function. Input in radians.",
    operation: (x) => Math.cos(x),
  },
  {
    id: "arccos",
    label: "ARCCOS",
    description: "Arccosine. Inverse cosine function. Returns angle in radians.",
    operation: (x) => Math.acos(x),
  },
  {
    id: "cosh",
    label: "COSH",
    description: "Hyperbolic cosine function. Defined as half the sum of the exponential function e^x and its inverse e^-x.",
    operation: (x) => Math.cosh(x),
  },
  {
    id: "ln",
    label: "LN",
    description: "Natural logarithm. Base-e logarithm of X.",
    operation: (x) => Math.log(x),
  },

  // Row 4
  {
    id: "tan",
    label: "TAN",
    description: "Tangent. Trigonometric tangent function. Input in radians.",
    operation: (x) => Math.tan(x),
  },
  {
    id: "arctan",
    label: "ARCTAN",
    description: "Arctangent. Inverse tangent function. Returns angle in radians.",
    operation: (x) => Math.atan(x),
  },
  {
    id: "tanh",
    label: "TANH",
    description: "Hyperbolic tangent function. Defined as sinh(x) / cosh(x).",
    operation: (x) => Math.tanh(x),
  },
  {
    id: "abs",
    label: "ABS",
    description: "Absolute value. Returns the magnitude of X without regard to sign.",
    operation: (x) => Math.abs(x),
  },

  // Row 5
  {
    id: "sec",
    label: "SEC",
    description: "Secant. Reciprocal of cosine. Defined as 1 / cos(x).",
    operation: (x) => 1 / Math.cos(x),
  },
  {
    id: "arcsec",
    label: "ARCSEC",
    description: "Arcsecant. Inverse secant function. Returns angle in radians.",
    operation: (x) => Math.acos(1 / x),
  },
  {
    id: "sech",
    label: "SECH",
    description: "Hyperbolic secant. Reciprocal of hyperbolic cosine. Defined as 1 / cosh(x).",
    operation: (x) => 1 / Math.cosh(x),
  },
  {
    id: "round",
    label: "ROUND",
    description: "Round to nearest integer. Rounds X to the closest whole number.",
    operation: (x) => Math.round(x),
  },

  // Row 6
  {
    id: "csc",
    label: "CSC",
    description: "Cosecant. Reciprocal of sine. Defined as 1 / sin(x).",
    operation: (x) => 1 / Math.sin(x),
  },
  {
    id: "arccsc",
    label: "ARCCSC",
    description: "Arccosecant. Inverse cosecant function. Returns angle in radians.",
    operation: (x) => Math.asin(1 / x),
  },
  {
    id: "csch",
    label: "CSCH",
    description: "Hyperbolic cosecant. Reciprocal of hyperbolic sine. Defined as 1 / sinh(x).",
    operation: (x) => 1 / Math.sinh(x),
  },
  {
    id: "npr",
    label: "NPR",
    description: "Permutation. Number of ways to arrange X items taken R1 at a time. Uses X and R1 from stack.",
    operation: (x, r1) => {
      const n = Math.floor(x);
      const r = Math.floor(r1);
      if (n < 0 || r < 0 || r > n) return NaN;
      let result = 1;
      for (let i = 0; i < r; i++) {
        result *= (n - i);
      }
      return result;
    },
    usesStack: true,
  },

  // Row 7
  {
    id: "cot",
    label: "COT",
    description: "Cotangent. Reciprocal of tangent. Defined as 1 / tan(x) or cos(x) / sin(x).",
    operation: (x) => 1 / Math.tan(x),
  },
  {
    id: "arccot",
    label: "ARCCOT",
    description: "Arccotangent. Inverse cotangent function. Returns angle in radians.",
    operation: (x) => Math.atan(1 / x),
  },
  {
    id: "coth",
    label: "COTH",
    description: "Hyperbolic cotangent. Reciprocal of hyperbolic tangent. Defined as cosh(x) / sinh(x).",
    operation: (x) => Math.cosh(x) / Math.sinh(x),
  },
  {
    id: "ncr",
    label: "NCR",
    description: "Combination. Number of ways to choose R1 items from X items. Uses X and R1 from stack.",
    operation: (x, r1) => {
      const n = Math.floor(x);
      const r = Math.floor(r1);
      if (n < 0 || r < 0 || r > n) return NaN;
      let result = 1;
      for (let i = 0; i < r; i++) {
        result *= (n - i) / (i + 1);
      }
      return result;
    },
    usesStack: true,
  },

  // Row 8 - Additional useful functions
  {
    id: "factorial",
    label: "X!",
    description: "Factorial. Product of all positive integers less than or equal to X.",
    operation: (x) => {
      const n = Math.floor(x);
      if (n < 0 || n > 170) return NaN; // 170! is max for double precision
      let result = 1;
      for (let i = 2; i <= n; i++) {
        result *= i;
      }
      return result;
    },
  },
  {
    id: "floor",
    label: "FLOOR",
    description: "Floor function. Returns largest integer less than or equal to X.",
    operation: (x) => Math.floor(x),
  },
  {
    id: "ceil",
    label: "CEIL",
    description: "Ceiling function. Returns smallest integer greater than or equal to X.",
    operation: (x) => Math.ceil(x),
  },
  {
    id: "frac",
    label: "FRAC",
    description: "Fractional part. Returns the decimal portion of X (X - floor(X)).",
    operation: (x) => x - Math.floor(x),
  },

  // Row 9 - More advanced operations
  {
    id: "cbrt",
    label: "CBRT",
    description: "Cube root. Returns the cubic root of X (X^(1/3)).",
    operation: (x) => Math.cbrt(x),
  },
  {
    id: "cube",
    label: "X^3",
    description: "Cube. Returns X multiplied by itself three times.",
    operation: (x) => x * x * x,
  },
  {
    id: "log2",
    label: "LOG 2",
    description: "Binary logarithm. Base-2 logarithm of X.",
    operation: (x) => Math.log2(x),
  },
  {
    id: "sign",
    label: "SIGN",
    description: "Sign function. Returns -1 for negative, 0 for zero, 1 for positive.",
    operation: (x) => Math.sign(x),
  },

  // Row 10 - Hyperbolic inverses
  {
    id: "asinh",
    label: "ASINH",
    description: "Inverse hyperbolic sine. Returns the area hyperbolic sine of X.",
    operation: (x) => Math.asinh(x),
  },
  {
    id: "acosh",
    label: "ACOSH",
    description: "Inverse hyperbolic cosine. Returns the area hyperbolic cosine of X.",
    operation: (x) => Math.acosh(x),
  },
  {
    id: "atanh",
    label: "ATANH",
    description: "Inverse hyperbolic tangent. Returns the area hyperbolic tangent of X.",
    operation: (x) => Math.atanh(x),
  },
  {
    id: "percent",
    label: "%",
    description: "Percentage. Divides X by 100. Useful for percent calculations.",
    operation: (x) => x / 100,
  },

  // Row 11 - Geometric and statistical
  {
    id: "deg-to-rad",
    label: "DEG→RAD",
    description: "Degrees to radians. Converts X from degrees to radians (X × π/180).",
    operation: (x) => (x * Math.PI) / 180,
  },
  {
    id: "rad-to-deg",
    label: "RAD→DEG",
    description: "Radians to degrees. Converts X from radians to degrees (X × 180/π).",
    operation: (x) => (x * 180) / Math.PI,
  },
  {
    id: "pythag",
    label: "PYTHAG",
    description: "Pythagorean sum. Returns sqrt(X² + R1²). Uses X and R1 from stack.",
    operation: (x, r1) => Math.sqrt(x * x + r1 * r1),
    usesStack: true,
  },
  {
    id: "mean",
    label: "MEAN",
    description: "Arithmetic mean. Returns the average of X and R1: (X + R1) / 2.",
    operation: (x, r1) => (x + r1) / 2,
    usesStack: true,
  },
];

// Helper to get operation by ID
export const getOperationById = (id) => {
  return deeperMathOperations.find((op) => op.id === id);
};