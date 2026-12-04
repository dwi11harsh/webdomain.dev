"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { TimelineMilestone } from "../../types/timeline";
import { TimelinePopup } from "./timeline-popup";

interface TimelineNodeProps {
  milestone: TimelineMilestone;
  yPosition: number;
  isFrontier: boolean;
  onSelectMilestone: (milestone: TimelineMilestone) => void;
}

/**
 * Individual vertical row in the course timeline.
 * - Years on the left
 * - Vertical line and node dot toward the left
 * - Small text content on the right
 * - Origin-aware popup card on hover
 * - Clickable covered topics with active tactile feedback
 */
export const TimelineNode: React.FC<TimelineNodeProps> = ({
  milestone,
  yPosition,
  isFrontier,
  onSelectMilestone,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const isCovered = milestone.status === "covered";

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setIsHovered(false);
    }, 140);
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isCovered) {
      onSelectMilestone(milestone);
    }
  };

  return (
    <div
      style={{ top: `${yPosition}px` }}
      className="absolute left-0 right-0 flex items-start group select-none"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* 1. Left Column: Year Indicator */}
      <div className="w-20 sm:w-28 text-right pr-4 sm:pr-6 shrink-0 pt-0.5">
        <span
          className={`font-mono text-sm sm:text-base font-bold tracking-tight transition-colors duration-150 ${
            isCovered ? "text-emerald-400" : "text-zinc-600"
          }`}
        >
          {milestone.formattedYear || milestone.year}
        </span>
      </div>

      {/* 2. Middle-Left Column: Milestone Node Dot (On the Line) */}
      <div className="w-8 sm:w-10 relative flex items-center justify-center shrink-0 pt-1">
        {/* Frontier pulse beacon */}
        {isFrontier && (
          <span className="absolute w-8 h-8 rounded-full bg-emerald-400/25 animate-ping pointer-events-none" />
        )}

        {isCovered ? (
          <motion.button
            type="button"
            onClick={handleClick}
            whileHover={{ scale: 1.22 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className={`relative z-20 w-6 h-6 rounded-full flex items-center justify-center bg-zinc-950 border-2 border-emerald-400 transition-colors shadow-[0_0_15px_rgba(16,185,129,0.6)] cursor-pointer focus:outline-none ${
              isFrontier
                ? "ring-4 ring-emerald-500/40"
                : "hover:border-teal-300"
            }`}
            aria-label={`${milestone.title} (${milestone.year})`}
          >
            {/* Radiant Core */}
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
          </motion.button>
        ) : (
          <div
            className="relative z-20 w-5 h-5 rounded-full flex items-center justify-center bg-zinc-950 border border-zinc-700/80 transition-transform duration-150 group-hover:scale-110 cursor-default"
            aria-label={`${milestone.title} (${milestone.year}) - Upcoming`}
          >
            {/* Muted Core */}
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
          </div>
        )}
      </div>

      {/* 3. Right Column: Small Text Content + Hover Popup Card */}
      <div className="relative flex-1 pl-3 sm:pl-6 max-w-xl pb-6">
        {/* Small text displayed on the timeline */}
        <div
          onClick={isCovered ? handleClick : undefined}
          className={`cursor-${isCovered ? "pointer" : "default"} transition-opacity duration-150`}
        >
          {/* Label Tag */}
          <span
            className={`inline-block text-[11px] font-semibold uppercase tracking-wider mb-0.5 transition-colors duration-150 ${
              isCovered ? "text-emerald-400/90" : "text-zinc-500"
            }`}
          >
            {milestone.label}
          </span>

          {/* Title */}
          <h3
            className={`text-sm sm:text-base font-semibold tracking-tight transition-colors duration-150 leading-snug ${
              isCovered
                ? "text-zinc-100 group-hover:text-emerald-200"
                : "text-zinc-500 group-hover:text-zinc-400"
            }`}
          >
            {milestone.title}
          </h3>

          {/* Discoverer */}
          <p
            className={`text-xs mt-0.5 transition-colors duration-150 ${
              isCovered ? "text-zinc-400" : "text-zinc-600"
            }`}
          >
            {milestone.discoverer.name}
          </p>
        </div>

        {/* Origin-aware floating popup card appearing on hover */}
        <AnimatePresence>
          {isHovered && (
            <TimelinePopup
              milestone={milestone}
              onOpenDetails={onSelectMilestone}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
