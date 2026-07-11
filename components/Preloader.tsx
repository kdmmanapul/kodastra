"use client";

import { useEffect, useState } from "react";

/** KODASTRA curtain: letters rise, then the panel wipes upward (clip-path). */
export default function Preloader() {
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const lift = setTimeout(() => setDone(true), 1100);
    // clip transition = 1s + .9s delay after `done`; unmount once it's finished
    const unmount = setTimeout(() => setGone(true), 3200);
    return () => {
      clearTimeout(lift);
      clearTimeout(unmount);
    };
  }, []);

  if (gone) return null;

  return (
    <div className={`pre ${done ? "done" : ""}`} aria-hidden>
      <div className="k">
        <span>KODASTRA</span>
      </div>
    </div>
  );
}
