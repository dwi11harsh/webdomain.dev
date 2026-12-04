/**
 * TimelineLine
 *
 * Renders the two vertical line segments inside the scrollable track:
 *   1. Covered segment — radiant emerald gradient with glow
 *   2. Upcoming segment — muted dashed line
 *
 * Positioned at the left-rail offset that aligns with the milestone dots.
 * Pure presentational — no state or event handlers.
 */

interface TimelineLineProps {
  /** Absolute y-px where the first milestone dot sits */
  startY: number;
  /** Absolute y-px where the last covered milestone dot sits */
  coveredEndY: number;
  /** Absolute y-px where the last milestone dot sits */
  lastY: number;
}

export const TimelineLine = ({
  startY,
  coveredEndY,
  lastY,
}: TimelineLineProps) => {
  return (
    /* Mobile: 80px year col + 16px dot center = 96px; Desktop: 112px + 20px = 132px */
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
  );
};
