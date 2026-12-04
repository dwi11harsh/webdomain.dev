/**
 * TimelineScrollableTrack
 *
 * The scrollable box that contains:
 *   - Ambient background gradient
 *   - Absolute-positioned vertical timeline line (covered + upcoming segments)
 *   - All TimelineNode milestone rows laid out at chronological y-positions
 *
 * Forwards the scroll container ref and onScroll handler so the parent
 * CourseTimeline can track scroll progress for the scrubber.
 */

import React from "react";
import type { TimelineMilestone } from "@/types";
import { TimelineNode } from "./timeline-node";
import { TimelineLine } from "./timeline-line";

interface TimelineScrollableTrackProps {
  scrollContainerRef: React.RefObject<HTMLDivElement | null>;
  onScroll: () => void;
  milestones: TimelineMilestone[];
  yPositions: number[];
  totalTrackHeight: number;
  frontierIndex: number;
  onSelectMilestone: (milestone: TimelineMilestone) => void;
}

export const TimelineScrollableTrack = ({
  scrollContainerRef,
  onScroll,
  milestones,
  yPositions,
  totalTrackHeight,
  frontierIndex,
  onSelectMilestone,
}: TimelineScrollableTrackProps) => {
  const startY = (yPositions[0] ?? 40) + 12;
  const coveredEndY =
    frontierIndex >= 0 ? (yPositions[frontierIndex] ?? 40) + 12 : startY;
  const lastY = (yPositions[yPositions.length - 1] ?? totalTrackHeight) + 12;

  return (
    <div
      ref={scrollContainerRef}
      onScroll={onScroll}
      className="relative flex-1 h-[680px] rounded-3xl border border-zinc-800/80 bg-zinc-950/70 backdrop-blur-md overflow-y-auto overflow-x-hidden p-4 sm:p-6 shadow-2xl scroll-smooth"
    >
      {/* Subtle Ambient Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_20%_20%,rgba(16,185,129,0.06),transparent)] pointer-events-none" />

      {/* Vertical Track Stage */}
      <div
        style={{ height: `${totalTrackHeight}px` }}
        className="relative w-full"
      >
        <TimelineLine startY={startY} coveredEndY={coveredEndY} lastY={lastY} />

        {/* Timeline Milestone Rows */}
        {milestones.map((milestone, index) => {
          const yPos = yPositions[index] ?? 40;
          const isFrontier = index === frontierIndex;

          return (
            <TimelineNode
              key={milestone.id}
              milestone={milestone}
              yPosition={yPos}
              isFrontier={isFrontier}
              onSelectMilestone={onSelectMilestone}
            />
          );
        })}
      </div>
    </div>
  );
};
