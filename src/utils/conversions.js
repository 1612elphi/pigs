const linearUnit = (id, label, symbol, factor) => ({
  id,
  label,
  symbol,
  factor,
});

const functionalUnit = (id, label, symbol, toBase, fromBase) => ({
  id,
  label,
  symbol,
  toBase,
  fromBase,
});

export const conversionCategories = [
  {
    id: "area",
    label: "Area",
    baseUnit: "square-meter",
    units: [
      linearUnit("square-millimeter", "Square Millimeter", "mm²", 1e-6),
      linearUnit("square-centimeter", "Square Centimeter", "cm²", 1e-4),
      linearUnit("square-meter", "Square Meter", "m²", 1),
      linearUnit("square-kilometer", "Square Kilometer", "km²", 1e6),
      linearUnit("square-inch", "Square Inch", "in²", 0.00064516),
      linearUnit("square-foot", "Square Foot", "ft²", 0.092903),
      linearUnit("square-yard", "Square Yard", "yd²", 0.836127),
      linearUnit("acre", "Acre", "ac", 4046.8564224),
      linearUnit("hectare", "Hectare", "ha", 10000),
    ],
  },
  {
    id: "cooking",
    label: "Cooking",
    baseUnit: "milliliter",
    units: [
      linearUnit("milliliter", "Milliliter", "mL", 1),
      linearUnit("liter", "Liter", "L", 1000),
      linearUnit("teaspoon", "Teaspoon (US)", "tsp", 4.92892),
      linearUnit("tablespoon", "Tablespoon (US)", "tbsp", 14.7868),
      linearUnit("fluid-ounce", "Fluid Ounce (US)", "fl oz", 29.5735),
      linearUnit("cup", "Cup (US)", "cup", 236.588),
      linearUnit("pint", "Pint (US)", "pt", 473.176),
      linearUnit("quart", "Quart (US)", "qt", 946.353),
      linearUnit("gallon", "Gallon (US)", "gal", 3785.41),
    ],
  },
  {
    id: "density",
    label: "Density",
    baseUnit: "kilogram-per-cubic-meter",
    units: [
      linearUnit("kilogram-per-cubic-meter", "Kilogram per Cubic Meter", "kg/m³", 1),
      linearUnit("gram-per-cubic-centimeter", "Gram per Cubic Centimeter", "g/cm³", 1000),
      linearUnit("pound-per-cubic-foot", "Pound per Cubic Foot", "lb/ft³", 16.0185),
      linearUnit("pound-per-cubic-inch", "Pound per Cubic Inch", "lb/in³", 27679.9),
    ],
  },
  {
    id: "distance",
    label: "Distance",
    baseUnit: "meter",
    units: [
      linearUnit("millimeter", "Millimeter", "mm", 0.001),
      linearUnit("centimeter", "Centimeter", "cm", 0.01),
      linearUnit("meter", "Meter", "m", 1),
      linearUnit("kilometer", "Kilometer", "km", 1000),
      linearUnit("inch", "Inch", "in", 0.0254),
      linearUnit("foot", "Foot", "ft", 0.3048),
      linearUnit("yard", "Yard", "yd", 0.9144),
      linearUnit("mile", "Mile", "mi", 1609.34),
      linearUnit("nautical-mile", "Nautical Mile", "nmi", 1852),
    ],
  },
  {
    id: "energy",
    label: "Energy",
    baseUnit: "joule",
    units: [
      linearUnit("joule", "Joule", "J", 1),
      linearUnit("kilojoule", "Kilojoule", "kJ", 1000),
      linearUnit("calorie", "Calorie (thermochemical)", "cal", 4.184),
      linearUnit("kilocalorie", "Kilocalorie", "kcal", 4184),
      linearUnit("watt-hour", "Watt-hour", "Wh", 3600),
      linearUnit("kilowatt-hour", "Kilowatt-hour", "kWh", 3.6e6),
      linearUnit("btu", "British Thermal Unit", "BTU", 1055.06),
    ],
  },
  {
    id: "force",
    label: "Force",
    baseUnit: "newton",
    units: [
      linearUnit("newton", "Newton", "N", 1),
      linearUnit("kilonewton", "Kilonewton", "kN", 1000),
      linearUnit("pound-force", "Pound-force", "lbf", 4.44822),
      linearUnit("ounce-force", "Ounce-force", "ozf", 0.2780139),
      linearUnit("dyne", "Dyne", "dyn", 1e-5),
    ],
  },
  {
    id: "light",
    label: "Light",
    baseUnit: "lux",
    units: [
      linearUnit("lux", "Lux", "lx", 1),
      linearUnit("foot-candle", "Foot-candle", "fc", 10.7639),
      linearUnit("photon", "Phot", "ph", 10000),
      linearUnit("lumen-per-square-foot", "Lumen per Square Foot", "lm/ft²", 10.7639),
    ],
  },
  {
    id: "mass",
    label: "Mass",
    baseUnit: "kilogram",
    units: [
      linearUnit("milligram", "Milligram", "mg", 1e-6),
      linearUnit("gram", "Gram", "g", 0.001),
      linearUnit("kilogram", "Kilogram", "kg", 1),
      linearUnit("metric-ton", "Metric Ton", "t", 1000),
      linearUnit("ounce", "Ounce", "oz", 0.0283495),
      linearUnit("pound", "Pound", "lb", 0.453592),
      linearUnit("stone", "Stone", "st", 6.35029),
    ],
  },
  {
    id: "power",
    label: "Power",
    baseUnit: "watt",
    units: [
      linearUnit("watt", "Watt", "W", 1),
      linearUnit("kilowatt", "Kilowatt", "kW", 1000),
      linearUnit("megawatt", "Megawatt", "MW", 1e6),
      linearUnit("horsepower", "Horsepower (mechanical)", "hp", 745.7),
    ],
  },
  {
    id: "pressure",
    label: "Pressure",
    baseUnit: "pascal",
    units: [
      linearUnit("pascal", "Pascal", "Pa", 1),
      linearUnit("kilopascal", "Kilopascal", "kPa", 1000),
      linearUnit("bar", "Bar", "bar", 100000),
      linearUnit("atmosphere", "Standard Atmosphere", "atm", 101325),
      linearUnit("psi", "Pound per Square Inch", "psi", 6894.76),
      linearUnit("torr", "Torr", "Torr", 133.322),
    ],
  },
  {
    id: "speed",
    label: "Speed",
    baseUnit: "meter-per-second",
    units: [
      linearUnit("meter-per-second", "Meter per Second", "m/s", 1),
      linearUnit("kilometer-per-hour", "Kilometer per Hour", "km/h", 0.277778),
      linearUnit("mile-per-hour", "Mile per Hour", "mph", 0.44704),
      linearUnit("knot", "Knot", "kn", 0.514444),
      linearUnit("foot-per-second", "Foot per Second", "ft/s", 0.3048),
    ],
  },
  {
    id: "temperature",
    label: "Temperature",
    baseUnit: "kelvin",
    units: [
      functionalUnit(
        "celsius",
        "Celsius",
        "°C",
        (value) => value + 273.15,
        (value) => value - 273.15,
      ),
      functionalUnit(
        "fahrenheit",
        "Fahrenheit",
        "°F",
        (value) => ((value - 32) * 5) / 9 + 273.15,
        (value) => ((value - 273.15) * 9) / 5 + 32,
      ),
      functionalUnit(
        "kelvin",
        "Kelvin",
        "K",
        (value) => value,
        (value) => value,
      ),
      functionalUnit(
        "rankine",
        "Rankine",
        "°R",
        (value) => value * (5 / 9),
        (value) => value * (9 / 5),
      ),
    ],
  },
  {
    id: "time",
    label: "Time",
    baseUnit: "second",
    units: [
      linearUnit("microsecond", "Microsecond", "µs", 1e-6),
      linearUnit("millisecond", "Millisecond", "ms", 0.001),
      linearUnit("second", "Second", "s", 1),
      linearUnit("minute", "Minute", "min", 60),
      linearUnit("hour", "Hour", "h", 3600),
      linearUnit("day", "Day", "d", 86400),
      linearUnit("week", "Week", "wk", 604800),
    ],
  },
  {
    id: "volume",
    label: "Volume",
    baseUnit: "cubic-meter",
    units: [
      linearUnit("cubic-centimeter", "Cubic Centimeter", "cm³", 1e-6),
      linearUnit("cubic-meter", "Cubic Meter", "m³", 1),
      linearUnit("liter", "Liter", "L", 0.001),
      linearUnit("milliliter", "Milliliter", "mL", 1e-6),
      linearUnit("cubic-inch", "Cubic Inch", "in³", 1.63871e-5),
      linearUnit("cubic-foot", "Cubic Foot", "ft³", 0.0283168),
      linearUnit("gallon", "Gallon (US)", "gal", 0.00378541),
    ],
  },
];

const isFunctional = (unit) => typeof unit.toBase === "function";

export function convertMeasurement(categoryId, fromUnitId, toUnitId, value) {
  const category = conversionCategories.find((cat) => cat.id === categoryId);
  if (!category) return value;

  const fromUnit = category.units.find((unit) => unit.id === fromUnitId);
  const toUnit = category.units.find((unit) => unit.id === toUnitId);

  if (!fromUnit || !toUnit) return value;

  const toBaseValue = isFunctional(fromUnit)
    ? fromUnit.toBase(value)
    : value * fromUnit.factor;

  const convertedValue = isFunctional(toUnit)
    ? toUnit.fromBase(toBaseValue)
    : toBaseValue / toUnit.factor;

  return convertedValue;
}

export function formatConvertedValue(value) {
  if (!Number.isFinite(value)) return "—";

  const absValue = Math.abs(value);
  if (absValue !== 0 && (absValue < 1e-6 || absValue >= 1e10)) {
    return value.toExponential(6);
  }

  return value
    .toLocaleString(undefined, {
      maximumFractionDigits: 12,
      useGrouping: true,
    })
    .replace(/\.0+$/, "")
    .replace(/(\.\d*?)0+$/, "$1");
}

export const sanitizeNumericString = (value) => value.replace(",", ".");

export const canConvertString = (value) => {
  if (value === "" || value === "-" || value === "-0" || value === "-0." || value === "0.") {
    return false;
  }

  const numericValue = Number(value);
  return Number.isFinite(numericValue);
};
