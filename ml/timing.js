// The content script, service worker and offscreen document have different time origins.
export function finishTiming(started) {
  const end = performance.now();
  return { ms: end - started, end: performance.timeOrigin + end };
}
