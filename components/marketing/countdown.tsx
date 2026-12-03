"use client";

import { useEffect, useState } from "react";

type Parts = {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
};

const BLOCKS: {
  key: keyof Parts;
  label: string;
  tone: string;
}[] = [
  { key: "days", label: "Days", tone: "bg-sunshine-yellow text-on-sunshine-yellow" },
  { key: "hours", label: "Hours", tone: "bg-sky-blue text-on-sky-blue" },
  { key: "minutes", label: "Mins", tone: "bg-coral text-on-coral" },
  { key: "seconds", label: "Secs", tone: "bg-surface-card text-on-surface-card" },
];

const PLACEHOLDER: Parts = {
  days: "--",
  hours: "--",
  minutes: "--",
  seconds: "--",
};

function pad(value: number): string {
  return value.toString().padStart(2, "0");
}

function remaining(targetMs: number): Parts {
  if (Number.isNaN(targetMs)) {
    return { days: "00", hours: "00", minutes: "00", seconds: "00" };
  }

  const secondsLeft = Math.max(0, Math.floor((targetMs - Date.now()) / 1000));

  return {
    days: pad(Math.floor(secondsLeft / 86400)),
    hours: pad(Math.floor((secondsLeft % 86400) / 3600)),
    minutes: pad(Math.floor((secondsLeft % 3600) / 60)),
    seconds: pad(secondsLeft % 60),
  };
}

/**
 * Counts down to an ISO date. Renders placeholders on the server and fills in
 * on the client, so the markup never disagrees between the two renders.
 */
export function Countdown({ target }: { target: string }) {
  const targetMs = new Date(target).getTime();
  const [parts, setParts] = useState<Parts | null>(null);

  useEffect(() => {
    const update = () => setParts(remaining(targetMs));
    // Fill in as soon as the first frame paints, then tick every second.
    const frame = window.requestAnimationFrame(update);
    const id = window.setInterval(update, 1000);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearInterval(id);
    };
  }, [targetMs]);

  const shown = parts ?? PLACEHOLDER;

  return (
    <div
      role="timer"
      aria-label="Time until the drop goes live"
      className="grid max-w-lg grid-cols-4 gap-2 sm:gap-4"
    >
      {BLOCKS.map((block) => (
        <div
          key={block.key}
          className={`rounded-xl border-2 border-outline p-2.5 text-center shadow-sticker-sm sm:p-4 sm:shadow-sticker ${block.tone}`}
        >
          <span className="block font-headline text-headline-lg-mobile tabular-nums sm:text-display-lg">
            {shown[block.key]}
          </span>
          <span className="font-label text-[10px] uppercase tracking-wider sm:text-label-sm">
            {block.label}
          </span>
        </div>
      ))}
    </div>
  );
}
