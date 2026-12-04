"use client";

/**
 * CourseHeaderActions
 *
 * Navigation button bar rendered in the top-right of the course header.
 * Contains:
 *   - Scroll-up arrow button
 *   - "Jump to Current" button (shown only when a covered frontier exists)
 *   - Scroll-down arrow button
 *
 * Marked "use client" because it handles click events.
 */

interface CourseHeaderActionsProps {
  frontierIndex: number;
  onScrollUp: () => void;
  onScrollDown: () => void;
  onJumpToFrontier: () => void;
}

export const CourseHeaderActions = ({
  frontierIndex,
  onScrollUp,
  onScrollDown,
  onJumpToFrontier,
}: CourseHeaderActionsProps) => {
  return (
    <div className="flex items-center gap-2 shrink-0">
      <button
        type="button"
        onClick={onScrollUp}
        className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800/80 transition-transform duration-120 active:scale-[0.97] cursor-pointer"
        aria-label="Scroll up"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 15l7-7 7 7"
          />
        </svg>
      </button>

      {frontierIndex >= 0 && (
        <button
          type="button"
          onClick={onJumpToFrontier}
          className="px-3.5 py-2 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-medium tracking-tight hover:bg-emerald-900/60 transition-transform duration-120 active:scale-[0.97] flex items-center gap-2 cursor-pointer shadow-sm shadow-emerald-950"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>Jump to Current</span>
        </button>
      )}

      <button
        type="button"
        onClick={onScrollDown}
        className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800/80 transition-transform duration-120 active:scale-[0.97] cursor-pointer"
        aria-label="Scroll down"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
    </div>
  );
};
