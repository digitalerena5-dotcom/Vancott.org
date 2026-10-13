"use client";

// The COB wall clip, at its original 1920x1080, 60 fps (client direction:
// never reduce this).
//
// WHICH FILE. Two encodes of the same clip, same resolution, same frame rate:
//   AV1    7.6 MB   smaller, but only smooth where the device decodes AV1 in
//                   HARDWARE (recent flagships, recent desktops)
//   H.264  10.2 MB  hardware-decoded on essentially every phone made
// A browser will say it "can play" AV1 even when it would decode it in
// software, and 1080p60 in software on a mid-range phone is what produced the
// stutter and flashing in this section. So the choice is made by asking the
// device directly (Media Capabilities API): AV1 only if playback would be both
// SMOOTH and POWER-EFFICIENT, i.e. hardware. Otherwise H.264. Unknown or
// unsupported API also means H.264, the safe file.
//
// A 720p file exists only as a safety net for data-saver or a 2G/3G-class
// link, where the full file could not play without stalling.
//
// LOADING. Nothing is requested until the section is about one and a half
// screens away; it plays when a quarter of it is visible and pauses when it
// leaves. The still behind it is the clip's exact first frame, so there is no
// jump when playback starts. Muted + loop + playsInline, because browsers
// refuse autoplay otherwise. Under reduced motion it does not play; the still
// stays.
import { useEffect, useRef } from "react";

const AV1 = { src: "/video/cob-wall-1080-av1.mp4", type: 'video/mp4; codecs="av01.0.09M.08"' };
const H264 = { src: "/video/cob-wall-1080.mp4", type: 'video/mp4; codecs="avc1.64002A"' };
const LITE = { src: "/video/cob-wall.mp4", type: "video/mp4" };
const POSTER = "/video/cob-wall-poster.jpg";   // the clip's exact first frame

function slowLink(): boolean {
  const c = (navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  }).connection;
  return !!c && (c.saveData === true || /(^|-)(2g|3g)$/.test(c.effectiveType ?? ""));
}

/** True only when this device decodes 1080p60 AV1 in hardware. */
async function av1IsHardware(): Promise<boolean> {
  try {
    const mc = navigator.mediaCapabilities;
    if (!mc?.decodingInfo) return false;
    const info = await mc.decodingInfo({
      type: "file",
      video: { contentType: AV1.type, width: 1920, height: 1080, bitrate: 3_900_000, framerate: 60 },
    });
    return info.supported && info.smooth && info.powerEfficient;
  } catch {
    return false;
  }
}

export default function CobVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const v = ref.current;
    const w = wrap.current;
    if (!v || !w) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let cancelled = false;
    let ready = false;        // a source has been attached
    let wantPlay = false;     // the section is on screen

    // NO BLACK FLASH. Between "play" and the first decoded frame a phone shows
    // the video surface empty (black), and the built-in poster is dropped at
    // that same moment: a dark blink in the middle of the section. So the
    // still is painted on the frame BEHIND the video instead, and the video
    // stays invisible until a real frame has actually been presented. The
    // viewer sees the still, then the still starts moving.
    const goLive = () => { if (!cancelled) w.classList.add("is-live"); };
    type RVFC = { requestVideoFrameCallback?: (cb: () => void) => number };
    const onPlaying = () => {
      const rv = v as HTMLVideoElement & RVFC;
      if (rv.requestVideoFrameCallback) rv.requestVideoFrameCallback(goLive);
      else requestAnimationFrame(goLive);
    };
    v.addEventListener("playing", onPlaying);

    const attach = async () => {
      const pick = slowLink() ? LITE : (await av1IsHardware()) ? AV1 : H264;
      if (cancelled) return;
      // one source, set directly: no <source> list for the browser to second-guess
      v.src = pick.src;
      v.preload = "auto";
      ready = true;
      if (wantPlay) v.play().catch(() => {});   // refused: the still simply stays
    };

    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        // the still is fetched here too, not at page load: a quarter-megabyte
        // image for a section most visits take a while to reach
        w.style.backgroundImage = `url(${POSTER})`;
        if (!reduced) attach();
      },
      { rootMargin: "200% 0px" }
    );
    const seen = new IntersectionObserver(
      ([e]) => {
        wantPlay = e.isIntersecting && !reduced;
        if (!ready) return;
        if (wantPlay) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 }
    );
    near.observe(v);
    seen.observe(v);
    return () => {
      cancelled = true; near.disconnect(); seen.disconnect();
      v.removeEventListener("playing", onPlaying);
    };
  }, []);

  return (
    <div ref={wrap} className="cob__vwrap">
      <video
        ref={ref}
        className="cob__video"
        preload="none"
        muted
        loop
        playsInline
        disablePictureInPicture
        controls={false}
        width={1920}
        height={1080}
        aria-label="Video of a VANCOTT COB fine-pitch LED wall playing aerial footage"
      />
    </div>
  );
}
