/*
   ____  _____ ____    _    _     ___ _   _ __  __
  |  _ \| ____/ ___|  / \  | |   |_ _| | | |  \/  |
  | |_) |  _|| |  _  / _ \ | |    | || | | | |\/| |
  |  _ <| |__| |_| |/ ___ \| |___ | || |_| | |  | |
  |_| \_\_____\____/_/   \_\_____|___|\___/|_|  |_|
  REGALIUM WEBSITE
  LOADER COMPONENT
  Reusable Regalium loading presentation.
*/
"use client";

export function RegaliumLoader() {
  return (
    <main role="status" aria-live="polite" aria-label="Loading Regalium Tokens"
      className="regalium-loader fixed inset-0 z-[10000] flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[#030303] text-white">
      <div className="regalium-loader-stars" aria-hidden="true" />
      <div className="relative flex flex-col items-center">
        <div className="regalium-loader-stage">
          <span className="regalium-loader-orbit regalium-loader-orbit-one" />
          <span className="regalium-loader-orbit regalium-loader-orbit-two" />
          <span className="regalium-loader-sweep" />
          <div className="regalium-loader-mark">
            <img src="/regalium-loader-icon.svg" alt="Regalium Tokens game controller emblem" width="287" height="197" />
          </div>
        </div>
        <div className="regalium-loader-track" aria-hidden="true"><span /></div>
      </div>
      <span className="sr-only">Loading the Regalium Tokens experience…</span>
    </main>
  );
}
