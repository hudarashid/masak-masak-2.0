export function formatSukatan(
  sukatan: string,
  jenisSukatan: string
): string | null {
  const numSukatan = parseFloat(sukatan);

  if (isNaN(numSukatan)) return null;

  if (numSukatan >= 1) {
    const lowerBound = Math.floor(numSukatan);
    const upperBound = Math.ceil(numSukatan);

    // If it's an exact number (e.g., 2.0), no range is needed
    return lowerBound === upperBound
      ? `${lowerBound} ${jenisSukatan}`
      : `${lowerBound}-${upperBound} ${jenisSukatan}`;
  } else {
    // Format fractions for numbers < 1
    const fractionMap: object = {
      0.25: "1/4",
      0.33: "1/3",
      0.5: "1/2",
      0.67: "2/3",
      0.75: "3/4",
    };

    const closestFraction = Object.keys(fractionMap).find(
      (key) => Math.abs(numSukatan - parseFloat(key)) < 0.1 // Tolerance for rounding
    );

    return closestFraction
      ? `${fractionMap[closestFraction as keyof typeof fractionMap]} ${jenisSukatan}`
      : `${numSukatan} ${jenisSukatan}`;
  }
}

export const formatLabel = (name: string, optional: boolean): string => {
  return optional ? `${name} (Pilihan)` : name;
};
