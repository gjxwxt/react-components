export function safeParseJson<T = unknown>(data: string, defaultValue: T = null as unknown as T): T {
  try {
    return JSON.parse(data);
  } catch (error) {
    console.error('safeParseJson: parse failed', error);
    return defaultValue;
  }
}

const removeHash = (hex: string): string => (hex.charAt(0) === '#' ? hex.slice(1) : hex);

const parseHex = (nakedHex: string): { r: string; g: string; b: string; a: string } => {
  const isShort = nakedHex.length === 3 || nakedHex.length === 4;
  const twoDigitHexR = isShort ? `${nakedHex.slice(0, 1)}${nakedHex.slice(0, 1)}` : nakedHex.slice(0, 2);
  const twoDigitHexG = isShort ? `${nakedHex.slice(1, 2)}${nakedHex.slice(1, 2)}` : nakedHex.slice(2, 4);
  const twoDigitHexB = isShort ? `${nakedHex.slice(2, 3)}${nakedHex.slice(2, 3)}` : nakedHex.slice(4, 6);
  const twoDigitHexA = ((isShort ? `${nakedHex.slice(3, 4)}${nakedHex.slice(3, 4)}` : nakedHex.slice(6, 8)) || 'ff');

  return { r: twoDigitHexR, g: twoDigitHexG, b: twoDigitHexB, a: twoDigitHexA };
};

const hexToDecimal = (hex: string): number => parseInt(hex, 16);

const hexesToDecimals = ({
  r,
  g,
  b,
  a,
}: {
  r: string;
  g: string;
  b: string;
  a: string;
}): { r: number; g: number; b: number; a: number } => ({
  r: hexToDecimal(r),
  g: hexToDecimal(g),
  b: hexToDecimal(b),
  a: +((hexToDecimal(a) / 255).toFixed(2)),
});

const isNumeric = (n: unknown): boolean => typeof n === 'number' && !isNaN(n) && isFinite(n);

const formatRgb = (
  decimalObject: { r: number; g: number; b: number; a: number },
  parameterA: number | undefined,
): string => {
  const { r, g, b, a: parsedA } = decimalObject;
  const a = isNumeric(parameterA) ? parameterA : parsedA;
  return `rgba(${r}, ${g}, ${b}, ${a})`;
};

export function hexToRgba(hex: string, opacity: number = 1): string {
  if (!hex) {
    return 'transparent';
  }

  const hashlessHex = removeHash(hex);
  const hexObject = parseHex(hashlessHex);
  const decimalObject = hexesToDecimals(hexObject);

  return formatRgb(decimalObject, opacity);
}
