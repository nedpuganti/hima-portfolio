/**
 * True when the visitor has asked to save data (Android "Data Saver", Chrome Lite mode).
 * Used to skip the optional three.js scenes and their ~120 kB download.
 */
export function prefersDataSaver(): boolean {
  if (typeof navigator === 'undefined') return false;
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return connection?.saveData === true;
}
