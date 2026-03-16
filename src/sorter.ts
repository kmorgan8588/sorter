export type SortedStatus = "STANDARD" | "SPECIAL" | "REJECTED";

const BULKY_VOLUME_THRESHOLD = 1_000_000; // in cm3
const HEAVY_MASS_THRESHOLD = 20; // in kg
/**
 * Package sorting function:
 * Special- If the package is bulky or heavy, but not both
 * Rejected- If the package is both bulky and heavy, or if the input is invalid (non-positive mass or volume)
 * Standard- If the package is neither bulky nor heavy
 * @param length dimension in cm
 * @param width dimension in cm
 * @param height dimension in cm
 * @param mass weight in kg
 * @returns Sorted package type status
 */
export const sort = (
  length: number,
  width: number,
  height: number,
  mass: number
): SortedStatus => {
  const volume = length * width * height;
  const isBulky = volume >= BULKY_VOLUME_THRESHOLD;
  const isHeavy = mass >= HEAVY_MASS_THRESHOLD;
    // in the event of bad INPUT, we also REJECT the package as it isn't possible to have nonexistent or negative mass or volume
  if ((isBulky && isHeavy) || mass <= 0 || volume <= 0) {
    return "REJECTED";
  } else if (isBulky || isHeavy) {
    return "SPECIAL";
  } else {
    return "STANDARD";
  }
};
