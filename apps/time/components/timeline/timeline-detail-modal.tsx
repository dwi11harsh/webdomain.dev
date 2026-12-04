"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { TimelineMilestone } from "../../types/timeline";

interface TimelineDetailModalProps {
  milestone: TimelineMilestone | null;
  onClose: () => void;
}

/**
 * Inspection Modal for clicked covered milestones.
 * Includes:
 * - Backdrop blur transition
 * - Modal scale(0.95) -> scale(1) with custom ease-out
 * - Escape key listener
 * - Touch-friendly and responsive layout
 */
export const TimelineDetailModal: React.FC<TimelineDetailModalProps> = ({
  milestone,
  onClose,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (milestone) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [milestone, onClose]);

  return (
    <AnimatePresence>
      {milestone && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{
              duration: 0.22,
              ease: [0.23, 1, 0.32, 1],
            }}
            style={{ transformOrigin: "center" }}
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl bg-zinc-950 border border-emerald-500/30 p-6 md:p-8 shadow-2xl shadow-emerald-950/30 z-10 text-zinc-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top accent light */}
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400" />

            {/* Close Button with :active scale */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-transform duration-120 active:scale-[0.95] cursor-pointer"
              aria-label="Close modal"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Header info */}
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-950 text-emerald-300 border border-emerald-700/60">
                {milestone.formattedYear || milestone.year}
              </span>
              <span className="text-xs uppercase tracking-wider text-emerald-400 font-medium">
                {milestone.label}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-4">
              {milestone.title}
            </h2>

            {/* Discoverer Card */}
            <div className="flex items-center gap-4 p-3.5 mb-6 rounded-2xl bg-zinc-900/80 border border-zinc-800/80">
              {milestone.discoverer.avatar && (
                <img
                  src={milestone.discoverer.avatar}
                  alt={milestone.discoverer.name}
                  className="w-12 h-12 rounded-full object-cover border border-emerald-500/40 ring-2 ring-emerald-500/20"
                />
              )}
              <div>
                <p className="text-sm font-semibold text-zinc-100">
                  {milestone.discoverer.name}
                </p>
                <p className="text-xs text-zinc-400">
                  {milestone.discoverer.role}{" "}
                  {milestone.discoverer.affiliation
                    ? `• ${milestone.discoverer.affiliation}`
                    : ""}
                </p>
                {milestone.discoverer.lifespan && (
                  <p className="text-[11px] text-zinc-500">
                    {milestone.discoverer.lifespan}
                  </p>
                )}
              </div>
            </div>

            {/* Media Image */}
            {milestone.media?.imageUrl && (
              <div className="mb-6 rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900">
                <img
                  src={milestone.media.imageUrl}
                  alt={milestone.media.caption || milestone.title}
                  className="w-full max-h-64 object-cover"
                />
                {milestone.media.caption && (
                  <p className="p-3 text-xs text-zinc-400 italic bg-zinc-900/90 border-t border-zinc-800">
                    {milestone.media.caption}
                  </p>
                )}
              </div>
            )}

            {/* Mathematical Formula / Insight */}
            {milestone.media?.formula && (
              <div className="p-4 mb-6 rounded-2xl bg-zinc-900/90 border border-emerald-500/30 text-center">
                <p className="text-xs text-emerald-400 uppercase tracking-widest font-mono mb-1">
                  Mathematical Formulation
                </p>
                <code className="text-sm sm:text-base font-mono text-emerald-300 font-semibold">
                  {milestone.media.formula}
                </code>
              </div>
            )}

            {/* Description */}
            <div className="space-y-4 text-sm text-zinc-300 leading-relaxed mb-6">
              <p className="text-base text-zinc-200 font-normal">
                {milestone.summary}
              </p>
              {milestone.description && <p>{milestone.description}</p>}
              {milestone.significance && (
                <div className="p-4 rounded-xl bg-emerald-950/20 border-l-4 border-emerald-500 text-xs sm:text-sm text-emerald-200">
                  <span className="font-semibold text-emerald-300 block mb-0.5">
                    Historical Paradigm Shift:
                  </span>
                  {milestone.significance}
                </div>
              )}
            </div>

            {/* Tags */}
            {milestone.tags && (
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-zinc-800/80">
                {milestone.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg text-xs bg-zinc-900 text-zinc-400 border border-zinc-800"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
