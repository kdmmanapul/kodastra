"use client";

import { useRef, useState } from "react";

const BARS = [45, 80, 100, 65, 35];

/**
 * A play button for a short audio clip. Nothing is fetched until it is
 * pressed, and it never plays by itself.
 */
export default function AudioSample({
  src,
  label,
  length,
}: {
  src: string;
  label: string;
  length: string;
}) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  function toggle() {
    const el = audio.current;
    if (!el) return;
    if (el.paused) {
      el.currentTime = 0;
      el.play().catch(() => setPlaying(false));
    } else {
      el.pause();
    }
  }

  return (
    <div className="flex items-center gap-5">
      <audio
        ref={audio}
        src={src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? "Pause" : "Play"}: ${label}`}
        className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-kvolt text-kbg transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kvolt"
      >
        <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
          {playing ? (
            <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
          ) : (
            <path d="M8 4.5v15l12-7.5z" />
          )}
        </svg>
      </button>
      <div>
        <div className="text-[1.05rem] font-semibold tracking-[-0.01em]">{label}</div>
        <div className="mt-1.5 flex items-center gap-3 font-mono text-[0.68rem] tracking-[0.18em] text-kdim uppercase">
          <span aria-hidden className="flex h-4 items-end gap-[3px]">
            {BARS.map((height, i) => (
              <span
                key={i}
                className={`w-[3px] origin-bottom rounded-full bg-kvolt transition-opacity ${
                  playing ? "eq-bar opacity-100" : "opacity-45"
                }`}
                style={{ height: `${height}%`, animationDelay: `${i * 0.12}s` }}
              />
            ))}
          </span>
          <span aria-live="polite">{playing ? "Playing" : length}</span>
        </div>
      </div>
    </div>
  );
}
