"use client";

import React from "react";
import type { TimelineMilestone } from "../../types/timeline";

interface TimelineScrubberProps {
  milestones: TimelineMilestone[];
  scrollProgress: number; // 0 to 1
  onSeek: (progress: number) => void;
}

/**
 * Vertical mini-map scrubber showing the entire historical progression.
 * Allows quick scrub and century jump navigation.
 */
export const TimelineScrubber: React.FC<TimelineScrubberProps> = ({
  milestones,
  scrollProgress,
  onSeek,
}) => {
  if (milestones.length === 0) return null;

  const minYear = milestones[0]?.year ?? 1654;
  const maxYear = milestones[milestones.length - 1]?.year ?? 2024;
  const totalYears = Math.max(1, maxYear - minYear);

  let lastCoveredYear = minYear;
  for (const m of milestones) {
    if (m.status === "covered") {
      lastCoveredYear = m.year;
    }
  }
  const coveredRatio = Math.min(
    1,
    Math.max(0, (lastCoveredYear - minYear) / totalYears),
  );

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickY = e.clientY - rect.top;
    const progress = Math.min(1, Math.max(0, clickY / rect.height));
    onSeek(progress);
  };

  const centuries = [
    { label: "1650", ratio: (1650 - minYear) / totalYears },
    { label: "1700", ratio: (1700 - minYear) / totalYears },
    { label: "1800", ratio: (1800 - minYear) / totalYears },
    { label: "1900", ratio: (1900 - minYear) / totalYears },
    { label: "2000", ratio: (2000 - minYear) / totalYears },
  ];

  return (
    <div className="hidden lg:flex flex-col items-center gap-2 select-none sticky top-24 pr-4">
      <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest writing-vertical">
        Timeline
      </span>

      {/* Vertical Track */}
      <div
        onClick={handleTrackClick}
        className="relative w-2.5 h-72 rounded-full bg-zinc-900 border border-zinc-800 cursor-pointer overflow-hidden shadow-inner group"
      >
        {/* Covered Vertical Segment */}
        <div
          style={{ height: `${coveredRatio * 100}%` }}
          className="absolute inset-x-0 top-0 bg-gradient-to-b from-emerald-600 via-teal-500 to-cyan-500 rounded-t-full shadow-[0_0_8px_rgba(16,185,129,0.5)]"
        />

        {/* Milestone Tick Marks */}
        {milestones.map((m) => {
          const ratio = (m.year - minYear) / totalYears;
          const isCovered = m.status === "covered";
          return (
            <div
              key={m.id}
              style={{ top: `${ratio * 100}%` }}
              className={`absolute left-0 right-0 h-[1.5px] -translate-y-1/2 pointer-events-none ${
                isCovered ? "bg-emerald-300/70" : "bg-zinc-700/80"
              }`}
            />
          );
        })}

        {/* Viewport Scrubber Handle */}
        <div
          style={{ top: `${scrollProgress * 100}%` }}
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-2 border-zinc-950 shadow-lg ring-2 ring-emerald-500/50 pointer-events-none transition-transform duration-75 group-hover:scale-125"
        />
      </div>

      {/* Century Jump Quick Links */}
      <div className="flex flex-col gap-1 text-[9px] font-mono text-zinc-500 mt-1">
        {centuries.map((c) => (
          <button
            key={c.label}
            type="button"
            onClick={() => onSeek(Math.max(0, Math.min(1, c.ratio)))}
            className="hover:text-emerald-400 transition-colors duration-100 cursor-pointer"
          >
            {c.label}
          </button>
        ))}
      </div>
    </div>
  );
};
