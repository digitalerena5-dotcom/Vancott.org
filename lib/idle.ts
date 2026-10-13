// Run non-essential setup AFTER the page has loaded and the main thread is
// free. Used for everything that is decoration rather than content: the WebGL
// background, smooth scrolling, the custom cursor, scroll effects.
//
// WHY: measured on a throttled phone profile, these effects all started
// during load and kept the main thread busy for 5 to 7 seconds, which is the
// window in which the visitor is trying to read and tap. None of them is
// needed to see or use the page, so they wait their turn.
//
// Returns a cancel function, safe to call from a React effect cleanup.
type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

export function whenIdle(cb: () => void, timeout = 2500): () => void {
  const w = window as IdleWindow;
  let cancelled = false;
  let idleId: number | undefined;
  let timerId: number | undefined;

  const run = () => { if (!cancelled) cb(); };
  const queue = () => {
    if (cancelled) return;
    if (w.requestIdleCallback) idleId = w.requestIdleCallback(run, { timeout });
    else timerId = window.setTimeout(run, 200);
  };

  if (document.readyState === "complete") queue();
  else window.addEventListener("load", queue, { once: true });

  return () => {
    cancelled = true;
    window.removeEventListener("load", queue);
    if (idleId !== undefined) w.cancelIdleCallback?.(idleId);
    window.clearTimeout(timerId);
  };
}

/** Devices that should not be given a full-screen animated shader at all. */
export function isLowPower(): boolean {
  const n = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  if (n.connection?.saveData) return true;
  if (typeof n.deviceMemory === "number" && n.deviceMemory < 4) return true;
  if (typeof n.hardwareConcurrency === "number" && n.hardwareConcurrency < 4) return true;
  return false;
}
