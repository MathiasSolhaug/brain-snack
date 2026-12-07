/** Short vibration on devices that support it (Android). iOS Safari ignores it; the visual feedback carries the meaning. */
export function haptic(pattern) {
  try {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    navigator.vibrate?.(pattern)
  } catch {
    // Not supported: nothing to do.
  }
}

export const HAPTIC = { tap: 8, correct: 18, wrong: [40, 50, 40] }
