"use client";

/**
 * CourseTimeline
 *
 * Top-level client component for the course timeline.
 * Owns all interactive state:
 *   - scrollContainerRef — for imperative scroll control
 *   - selectedMilestone  — milestone clicked for the detail modal
 *   - scrollProgress     — 0-to-1 value tracked for the mini scrubber
 *
 * Layout:
 *   - CourseHeader (subject, title, subtitle, nav buttons)
 *   - Main stage row:
 *       ├─ TimelineScrollableTrack (timeline line + milestone nodes)
 *       └─ TimelineScrubber         (vertical mini-map, desktop only)
 *   - TimelineDetailModal (full-screen modal on milestone click)
 */

import { useState, useRef } from "react";
import type { CourseTimelineData, TimelineMilestone } from "@/types";
import { getTimelineLayout } from "@/utils/timeLayout";
import { TimelineScrubber } from "./timeline-scrubber";
import { TimelineDetailModal } from "./timeline-detail-modal";
import { CourseHeader } from "./course-header";
import { TimelineScrollableTrack } from "./timeline-scrollable-track";

export interface CourseTimelineProps {
  data: CourseTimelineData;
  className?: string;
}

export const CourseTimeline = ({
  data,
  className = "",
}: CourseTimelineProps) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [selectedMilestone, setSelectedMilestone] =
    useState<TimelineMilestone | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Compute y-coordinates using the shared utility
  const { yPositions, totalTrackHeight, frontierIndex } = getTimelineLayout(
    data.milestones,
  );

  // Track vertical scroll progress for the mini scrubber
  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } =
        scrollContainerRef.current;
      const maxScroll = scrollHeight - clientHeight;
      if (maxScroll > 0) {
        setScrollProgress(Math.min(1, Math.max(0, scrollTop / maxScroll)));
      }
    }
  };

  // Jump to a specific milestone by index
  const jumpToMilestone = (index: number) => {
    if (scrollContainerRef.current && yPositions[index] !== undefined) {
      const targetY = yPositions[index] - 120;
      scrollContainerRef.current.scrollTo({
        top: Math.max(0, targetY),
        behavior: "smooth",
      });
    }
  };

  // Seek the scroll position via the scrubber progress value (0-1)
  const handleScrubberSeek = (progress: number) => {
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

  return (
    <div className={`relative w-full flex flex-col ${className}`}>
      {/* Course Header: title, subject, subtitle, navigation buttons */}
      <CourseHeader
        subject={data.subject}
        title={data.title}
        subtitle={data.subtitle}
        frontierIndex={frontierIndex}
        onScrollUp={() => scrollByAmount(-350)}
        onScrollDown={() => scrollByAmount(350)}
        onJumpToFrontier={() => jumpToMilestone(frontierIndex)}
      />

      {/* Main Stage: scrollable track + desktop mini scrubber */}
      <div className="relative w-full max-w-5xl mx-auto flex items-start gap-4">
        <TimelineScrollableTrack
          scrollContainerRef={scrollContainerRef}
          onScroll={handleScroll}
          milestones={data.milestones}
          yPositions={yPositions}
          totalTrackHeight={totalTrackHeight}
          frontierIndex={frontierIndex}
          onSelectMilestone={setSelectedMilestone}
        />

        {/* Vertical Mini-Scrubber (desktop only) */}
        <TimelineScrubber
          milestones={data.milestones}
          scrollProgress={scrollProgress}
          onSeek={handleScrubberSeek}
        />
      </div>

      {/* Full Inspection Modal — opens when a covered milestone is clicked */}
      <TimelineDetailModal
        milestone={selectedMilestone}
        onClose={() => setSelectedMilestone(null)}
      />
    </div>
  );
};
