// HAPTICS ENGINE (phones only). One call, every platform:
//
//   haptic("tick" | "select" | "tap" | "press" | "confirm" | "error")
//
// THE VOCABULARY, lightest to heaviest. Each is tied to what the touch MEANS,
// never to how big the element is, so the same gesture always feels the same:
//   (durations shown are the crisp set; older phones get longer ones)
//   tick     5 ms    a hairline: a menu item, a link in the menu, a checkbox
//   select   7 ms    choosing between options: a product tab, a film chapter,
//                    next/previous in the gallery
//   tap      9 ms    a button doing something: open/close a panel, an FAQ
//                    answer, back-to-top
//   press   13 ms    a commitment: Call, WhatsApp, the main buttons
//   confirm 8·60·14  double beat: the quote was sent
//   error  16·80·16  two firm knocks: the form is missing something
//
// PLATFORMS
//   Android / Chrome   navigator.vibrate(pattern). Two duration sets: crisp
//                      5-16 ms for Android 12+ motors, 18-32 ms for older
//                      phones whose motors ignore shorter pulses (see below).
//   iOS Safari 17.4+   no vibrate API. Toggling a hidden <input switch> from a
//                      user gesture fires the system's own Taptic tick, the
//                      same one iOS uses for its toggles. One tick per pattern,
//                      two for confirm and error.
//   desktop / mouse    never fires: gated to touch screens (pointer: coarse).
//
// RULES: only from a user gesture (browsers ignore it otherwise), one pulse
// per 45 ms so fast taps never blur into a buzz, and never allowed to throw:
// feedback must not break the interaction it decorates.
//
// WIRING: components/HapticsLayer.tsx applies it site-wide by what each
// element is (call links, buttons, summaries...); an element can choose its own
// with data-haptic="select" etc., or opt out with data-haptic="none".

export type HapticPattern = "tick" | "select" | "tap" | "press" | "confirm" | "error";

// Two motor classes. Phones on Android 12+ (Galaxy S22 onward, Pixel 6...)
// mostly have linear motors that click crisply at 5-15 ms. Older phones
// (Galaxy S9/S10, Android 8-11) have motors that need ~20 ms just to spin up,
// so a 5 ms pulse is never felt there: they get longer pulses that still read
// as a click, not a buzz. Tested: S9 felt nothing on the crisp set.
const CRISP: Record<HapticPattern, number[]> = {
  tick: [5],
  select: [7],
  tap: [9],
  press: [13],
  confirm: [8, 60, 14],
  error: [16, 80, 16],
};
const LEGACY: Record<HapticPattern, number[]> = {
  tick: [18],
  select: [20],
  tap: [24],
  press: [30],
  confirm: [22, 70, 30],
  error: [32, 90, 32],
};
// Until we know the Android version, assume an older motor: a pulse that is a
// touch firm on a new phone beats one that is never felt on an old one.
let PATTERNS = LEGACY;

// Chrome freezes the user-agent string at "Android 10", so the real version
// comes from User-Agent Client Hints (Chrome / Samsung Internet), asked once.
if (typeof navigator !== "undefined") {
  const uad = (navigator as Navigator & {
    userAgentData?: { getHighEntropyValues?: (h: string[]) => Promise<{ platform?: string; platformVersion?: string }> };
  }).userAgentData;
  uad?.getHighEntropyValues?.(["platformVersion"])
    .then((v) => {
      const major = parseInt(v.platformVersion || "", 10);
      if (v.platform === "Android" && major >= 12) PATTERNS = CRISP;
    })
    .catch(() => { /* keep the legacy set */ });
}
// iOS can only tick: how many ticks, and the gap between them
const IOS_TICKS: Record<HapticPattern, number> = { tick: 1, select: 1, tap: 1, press: 1, confirm: 2, error: 2 };

export const isHapticPattern = (v: string | null | undefined): v is HapticPattern =>
  !!v && v in PATTERNS;

let last = 0;
let iosSwitch: HTMLLabelElement | null = null;
let touch: boolean | null = null;

function isTouch(): boolean {
  if (touch === null) {
    touch = typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
  }
  return touch;
}

function iosTick() {
  if (!iosSwitch) {
    const input = document.createElement("input");
    input.type = "checkbox";
    input.setAttribute("switch", "");
    input.id = "vc-haptic-switch";
    input.tabIndex = -1;
    input.setAttribute("aria-hidden", "true");
    const label = document.createElement("label");
    label.htmlFor = input.id;
    label.setAttribute("aria-hidden", "true");
    for (const el of [input, label]) {
      el.style.cssText = "position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;left:-9999px;top:0";
    }
    document.body.append(input, label);
    iosSwitch = label;
  }
  iosSwitch.click();
}

export function haptic(pattern: HapticPattern = "tap") {
  if (typeof window === "undefined" || !isTouch()) return;
  const now = performance.now();
  if (now - last < 45) return;
  last = now;
  try {
    if (typeof navigator.vibrate === "function") {
      navigator.vibrate(PATTERNS[pattern]);
      return;
    }
    if (/iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.userAgent))) {
      iosTick();
      if (IOS_TICKS[pattern] > 1) setTimeout(iosTick, 90);
    }
  } catch {
    /* never let feedback break an interaction */
  }
}
