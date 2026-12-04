"use client";

import React from "react";
import { motion } from "motion/react";
import type { TimelineMilestone } from "../../types/timeline";

interface TimelinePopupProps {
  milestone: TimelineMilestone;
  onOpenDetails?: (milestone: TimelineMilestone) => void;
}

/**
 * Origin-aware floating popup card anchored from the milestone node.
 * Scales in smoothly from scale(0.95) with Emil Kowalski's custom ease curve.
 */
export const TimelinePopup: React.FC<TimelinePopupProps> = ({
  milestone,
  onOpenDetails,
}) => {
  const isCovered = milestone.status === "covered";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, x: -8 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.95, x: -6 }}
      transition={{
        duration: 0.18,
        ease: [0.23, 1, 0.32, 1],
      }}
      style={{ transformOrigin: "left 28px" }}
      className="absolute left-0 -top-3 w-80 sm:w-96 z-50 pointer-events-auto"
      onClick={(e) => e.stopPropagation()}
    >
      <div
        className={`relative overflow-hidden rounded-2xl p-4 sm:p-5 shadow-2xl backdrop-blur-2xl transition-colors duration-200 ${
          isCovered
            ? "border border-emerald-500/40 bg-zinc-950/98 shadow-emerald-950/60"
            : "border border-zinc-700/80 bg-zinc-950/98 shadow-black/80"
        }`}
      >
        {/* Top accent line */}
        <div
          className={`absolute inset-x-0 top-0 h-[2px] ${
            isCovered
              ? "bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400"
              : "bg-gradient-to-r from-zinc-700 via-zinc-800 to-transparent"
          }`}
        />

        {/* Header: Discoverer & Year Pill */}
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            {milestone.discoverer.avatar && (
              <img
                src={milestone.discoverer.avatar}
                alt={milestone.discoverer.name}
                className="w-9 h-9 rounded-full object-cover border border-zinc-700/80 ring-1 ring-white/10 shrink-0"
              />
            )}
            <div className="min-w-0">
              <p className="text-xs font-semibold text-zinc-100 truncate">
                {milestone.discoverer.name}
              </p>
              <p className="text-[10px] text-zinc-400 truncate">
                {milestone.discoverer.lifespan || milestone.discoverer.role}
              </p>
            </div>
          </div>

          <span
            className={`px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold tracking-tight shrink-0 ${
              isCovered
                ? "bg-emerald-950/90 text-emerald-300 border border-emerald-800/70"
                : "bg-zinc-900 text-zinc-400 border border-zinc-800"
            }`}
          >
            {milestone.formattedYear || milestone.year}
          </span>
        </div>

        {/* Title */}
        <h4 className="text-sm sm:text-base font-semibold text-zinc-100 tracking-tight leading-snug mb-1.5">
          {milestone.title}
        </h4>

        {/* Summary */}
        <p className="text-xs text-zinc-300 leading-relaxed line-clamp-3 mb-3">
          {milestone.summary}
        </p>

        {/* Thumbnail Image */}
        {milestone.media?.imageUrl && (
          <div className="relative w-full h-28 mb-3 rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900">
            <img
              src={milestone.media.imageUrl}
              alt={milestone.media.caption || milestone.title}
              className="w-full h-full object-cover brightness-95 contrast-105"
            />
            {milestone.media.caption && (
              <div className="absolute inset-x-0 bottom-0 px-2.5 py-1 bg-gradient-to-t from-black/85 to-transparent text-[10px] text-zinc-300 truncate">
                {milestone.media.caption}
              </div>
            )}
          </div>
        )}

        {/* Key Formula */}
        {milestone.media?.formula && (
          <div className="mb-3 px-3 py-1.5 rounded-lg bg-zinc-900/95 border border-zinc-800 font-mono text-[11px] text-emerald-400 text-center tracking-wide overflow-x-auto">
            <code>{milestone.media.formula}</code>
          </div>
        )}

        {/* Tags */}
        {milestone.tags && milestone.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {milestone.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800/80"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Action Button */}
        {isCovered ? (
          <button
            type="button"
            onClick={() => onOpenDetails?.(milestone)}
            className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-medium tracking-tight transition-transform duration-120 active:scale-[0.97] flex items-center justify-center gap-1.5 shadow-md shadow-emerald-950/60 cursor-pointer"
          >
            <span>Explore Discovery</span>
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </button>
        ) : (
          <div className="w-full py-1.5 px-3 rounded-xl bg-zinc-900/80 border border-zinc-800/80 text-zinc-500 text-[11px] font-medium text-center flex items-center justify-center gap-1.5 select-none">
            <svg
              className="w-3.5 h-3.5 opacity-60"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
            <span>Upcoming Topic</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};
