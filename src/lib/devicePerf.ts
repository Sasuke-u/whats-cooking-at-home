/**
 * Detects whether the current device/browser should default to the lightweight
 * 2D ingredient list instead of the 3D WebGL fridge.
 */
export function hasWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function shouldPrefer2DFridge(): boolean {
  if (typeof window === 'undefined') return true;
  if (!hasWebGLSupport()) return true;

  const isNarrowScreen = window.matchMedia('(max-width: 767px)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lowCpu = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4;

  const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  const slowNetwork =
    Boolean(connection?.saveData) ||
    connection?.effectiveType === '2g' ||
    connection?.effectiveType === 'slow-2g';

  return isNarrowScreen || prefersReducedMotion || lowCpu || slowNetwork;
}
