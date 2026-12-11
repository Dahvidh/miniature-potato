"use client";

import { useEffect, useState } from "react";

export function InitialRegaliumLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const startedAt = Date.now();
    let finished = false;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    const minimumVisibleMs = 900;

    const finish = () => {
      if (finished) return;
      finished = true;
      const remaining = Math.max(0, minimumVisibleMs - (Date.now() - startedAt));
      hideTimer = setTimeout(() => setVisible(false), remaining);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }

    // A broken or stalled external resource must never trap visitors on the loader.
    const failsafe = setTimeout(finish, 12000);

    return () => {
      window.removeEventListener("load", finish);
      clearTimeout(failsafe);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[10000]">
      <RegaliumLoaderScreen />
    </div>
  );
}

function RegaliumLoaderScreen() {
  return (
    <main role="status" aria-live="polite" aria-label="Loading Regalium"
      className="regalium-loader flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[#030303] text-white">
      <div className="regalium-loader-stars" aria-hidden="true" />
      <div className="relative flex flex-col items-center">
        <div className="regalium-loader-stage">
          <span className="regalium-loader-orbit regalium-loader-orbit-one" />
          <span className="regalium-loader-orbit regalium-loader-orbit-two" />
          <span className="regalium-loader-sweep" />
          <div className="regalium-loader-mark">
            <img src="/regalium-gamepad.svg" alt="" width="287" height="197" />
          </div>
          <span className="regalium-loader-rune">RGLM</span>
        </div>
        <div className="regalium-loader-track" aria-hidden="true"><span /></div>
        <p className="mt-7 font-display text-xs font-semibold uppercase tracking-[0.42em] text-white/75">Entering Regalium</p>
        <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-white/35">Preparing your arena</p>
      </div>
      <span className="sr-only">Loading the Regalium experience…</span>
    </main>
  );
}
