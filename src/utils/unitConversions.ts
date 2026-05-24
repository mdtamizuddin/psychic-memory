export type UnitCategory = 'Length' | 'Weight' | 'Temperature' | 'Area' | 'Speed';

export const units: Record<UnitCategory, string[]> = {
  Length: ['Meters', 'Kilometers', 'Miles', 'Feet', 'Inches'],
  Weight: ['Kilograms', 'Grams', 'Pounds', 'Ounces'],
  Temperature: ['Celsius', 'Fahrenheit', 'Kelvin'],
  Area: ['Square Meters', 'Square Kilometers', 'Square Miles', 'Acres'],
  Speed: ['Meters/Second', 'Kilometers/Hour', 'Miles/Hour', 'Knots'],
};

const conversionRates: any = {
  Length: {
    Meters: 1,
    Kilometers: 1000,
    Miles: 1609.34,
    Feet: 0.3048,
    Inches: 0.0254,
  },
  Weight: {
    Kilograms: 1,
    Grams: 0.001,
    Pounds: 0.453592,
    Ounces: 0.0283495,
  },
  Area: {
    'Square Meters': 1,
    'Square Kilometers': 1000000,
    'Square Miles': 2589988.11,
    Acres: 4046.86,
  },
  Speed: {
    'Meters/Second': 1,
    'Kilometers/Hour': 1 / 3.6,
    'Miles/Hour': 0.44704,
    Knots: 0.514444,
  },
};

export const convert = (
  value: string,
  from: string,
  to: string,
  category: UnitCategory
): string => {
  const numValue = parseFloat(value);
  if (isNaN(numValue)) return '';

  if (category === 'Temperature') {
    let celsius;
    if (from === 'Celsius') celsius = numValue;
    else if (from === 'Fahrenheit') celsius = (numValue - 32) * (5 / 9);
    else celsius = numValue - 273.15;

    let result;
    if (to === 'Celsius') result = celsius;
    else if (to === 'Fahrenheit') result = celsius * (9 / 5) + 32;
    else result = celsius + 273.15;

    return result.toFixed(4);
  }

  const rates = conversionRates[category];
  const valueInBase = numValue * rates[from];
  const result = valueInBase / rates[to];

  return result.toFixed(4);
};
