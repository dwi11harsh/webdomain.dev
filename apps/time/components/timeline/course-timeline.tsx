"use client";

import React, { useState, useRef, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { CourseTimelineData, TimelineMilestone } from "../../types/timeline";
import { TimelineNode } from "./timeline-node";
import { TimelineDetailModal } from "./timeline-detail-modal";
import { TimelineScrubber } from "./timeline-scrubber";

interface CourseTimelineProps {
  data: CourseTimelineData;
  className?: string;
}

/**
 * Vertical Course Timeline Component:
 * - Years on the left
 * - Timeline line toward the left
 * - Content on the right
 * - True relative vertical distance based on historical elapsed time
 * - Color tells the story: radiant emerald (covered) vs muted zinc (upcoming)
 * - Clickable covered topics with active tactile feedback
 * - Origin-aware hover popups powered by motion/react
 */
export const CourseTimeline: React.FC<CourseTimelineProps> = ({
  data,
  className = "",
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [selectedMilestone, setSelectedMilestone] = useState<TimelineMilestone | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Compute y-coordinates for all milestones preserving relative chronological distance
  const { yPositions, totalTrackHeight, frontierIndex } = useMemo(() => {
    const milestones = data.milestones;
    if (milestones.length === 0) {
      return { yPositions: [], totalTrackHeight: 0, frontierIndex: -1 };
    }

    const positions: number[] = [];
    const minGap = 135; // Minimum vertical breathing room
    const pixelsPerYear = 4.2; // Chronological delta scaling factor
    const maxAdditionalGap = 260; // Cap large multi-decade gaps

    let currentY = 40;
    positions.push(currentY);

    for (let i = 1; i < milestones.length; i++) {
      const prev = milestones[i - 1];
      const curr = milestones[i];
      if (prev && curr) {
        const deltaYears = Math.max(0, curr.year - prev.year);
        const gap = minGap + Math.min(maxAdditionalGap, deltaYears * pixelsPerYear);
        currentY += Math.round(gap);
      }
      positions.push(currentY);
    }

    const trackHeight = currentY + 120;

    // Identify frontier index (last covered milestone)
    let fIndex = -1;
    for (let i = 0; i < milestones.length; i++) {
      if (milestones[i]?.status === "covered") {
        fIndex = i;
      }
    }

    return {
      yPositions: positions,
      totalTrackHeight: trackHeight,
      frontierIndex: fIndex,
    };
  }, [data.milestones]);

  // Track vertical scroll progress
  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = scrollContainerRef.current;
      const maxScroll = scrollHeight - clientHeight;
      if (maxScroll > 0) {
        setScrollProgress(Math.min(1, Math.max(0, scrollTop / maxScroll)));
      }
    }
  };

  // Jump to specific milestone smoothly
  const jumpToMilestone = (index: number) => {
    if (scrollContainerRef.current && yPositions[index] !== undefined) {
      const targetY = yPositions[index] - 120;
      scrollContainerRef.current.scrollTo({
        top: Math.max(0, targetY),
        behavior: "smooth",
      });
    }
  };

  // Seek via mini scrubber
  const handleSeek = (progress: number) => {
    if (scrollContainerRef.current) {
      const { scrollHeight, clientHeight } = scrollContainerRef.current;
      const maxScroll = scrollHeight - clientHeight;
      scrollContainerRef.current.scrollTo({
        top: maxScroll * progress,
        behavior: "smooth",
      });
    }
  };

  const scrollByAmount = (amount: number) => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        top: amount,
        behavior: "smooth",
      });
    }
  };

  // Coordinates for vertical line segments
  const startY = (yPositions[0] ?? 40) + 12;
  const coveredEndY = frontierIndex >= 0 ? (yPositions[frontierIndex] ?? 40) + 12 : startY;
  const lastY = (yPositions[yPositions.length - 1] ?? totalTrackHeight) + 12;

  return (
    <div className={`relative w-full flex flex-col ${className}`}>
      {/* Course Header Banner */}
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 pt-4 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
            <span className="text-xs font-mono font-medium tracking-wider uppercase text-emerald-400">
              {data.subject}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white mb-2">
            {data.title}
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
            {data.subtitle}
          </p>
        </div>

        {/* Navigation Action Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollByAmount(-350)}
            className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800/80 transition-transform duration-120 active:scale-[0.97] cursor-pointer"
            aria-label="Scroll up"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
          </button>

          {frontierIndex >= 0 && (
            <button
              type="button"
              onClick={() => jumpToMilestone(frontierIndex)}
              className="px-3.5 py-2 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-medium tracking-tight hover:bg-emerald-900/60 transition-transform duration-120 active:scale-[0.97] flex items-center gap-2 cursor-pointer shadow-sm shadow-emerald-950"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Jump to Current</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => scrollByAmount(350)}
            className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800/80 transition-transform duration-120 active:scale-[0.97] cursor-pointer"
            aria-label="Scroll down"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Main Vertical Stage Container */}
      <div className="relative w-full max-w-5xl mx-auto flex items-start gap-4">
        {/* Scrollable Timeline Box */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="relative flex-1 h-[680px] rounded-3xl border border-zinc-800/80 bg-zinc-950/70 backdrop-blur-md overflow-y-auto overflow-x-hidden p-4 sm:p-6 shadow-2xl scroll-smooth"
        >
          {/* Subtle Ambient Background */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_20%_20%,rgba(16,185,129,0.06),transparent)] pointer-events-none" />

          {/* Vertical Track Stage */}
          <div
            style={{ height: `${totalTrackHeight}px` }}
            className="relative w-full"
          >
            {/* The Vertical Line: Positioned toward the left */}
            {/* Mobile: 80px year + 16px center = 96px; Desktop: 112px year + 20px center = 132px */}
            <div className="absolute left-[96px] sm:left-[132px] -translate-x-1/2 top-0 bottom-0 pointer-events-none">
              {/* 1. Covered Segment: Radiant Emerald Gradient with glow */}
              <div
                style={{
                  top: `${startY}px`,
                  height: `${Math.max(0, coveredEndY - startY)}px`,
                }}
                className="absolute left-1/2 -translate-x-1/2 w-[3px] bg-gradient-to-b from-emerald-500 via-teal-400 to-cyan-400 rounded-full shadow-[0_0_14px_rgba(16,185,129,0.75)]"
              />

              {/* 2. Upcoming Segment: Muted Dashed Vertical Line */}
              <div
                style={{
                  top: `${coveredEndY}px`,
                  height: `${Math.max(0, lastY - coveredEndY)}px`,
                }}
                className="absolute left-1/2 -translate-x-1/2 w-0 border-l-2 border-dashed border-zinc-700/80"
              />
            </div>

            {/* Timeline Milestone Rows */}
            {data.milestones.map((milestone, index) => {
              const yPos = yPositions[index] ?? 40;
              const isFrontier = index === frontierIndex;

              return (
                <TimelineNode
                  key={milestone.id}
                  milestone={milestone}
                  yPosition={yPos}
                  isFrontier={isFrontier}
                  onSelectMilestone={(m) => setSelectedMilestone(m)}
                />
              );
            })}
          </div>
        </div>

        {/* Vertical Mini-Scrubber on Desktop */}
        <TimelineScrubber
          milestones={data.milestones}
          scrollProgress={scrollProgress}
          onSeek={handleSeek}
        />
      </div>

      {/* Full Inspection Modal when a covered milestone is clicked */}
      <TimelineDetailModal
        milestone={selectedMilestone}
        onClose={() => setSelectedMilestone(null)}
      />
    </div>
  );
};
