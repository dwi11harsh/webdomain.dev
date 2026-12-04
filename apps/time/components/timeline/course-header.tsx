/**
 * CourseHeader
 *
 * The top banner section of the course timeline.
 * Displays:
 *   - Live status dot + subject label
 *   - Course title (h1)
 *   - Course subtitle
 *   - Navigation action buttons (scroll up/down, jump to frontier)
 *
 * Pure presentational aside from forwarding callbacks to CourseHeaderActions.
 */

import { CourseHeaderActions } from "./course-header-actions";

interface CourseHeaderProps {
  subject: string;
  title: string;
  subtitle: string;
  frontierIndex: number;
  onScrollUp: () => void;
  onScrollDown: () => void;
  onJumpToFrontier: () => void;
}

export const CourseHeader = ({
  subject,
  title,
  subtitle,
  frontierIndex,
  onScrollUp,
  onScrollDown,
  onJumpToFrontier,
}: CourseHeaderProps) => {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 pt-4 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
      {/* Course Title Group */}
      <div>
        {/* Subject Label with live pulse */}
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
          <span className="text-xs font-mono font-medium tracking-wider uppercase text-emerald-400">
            {subject}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white mb-2">
          {title}
        </h1>

        <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      </div>

      {/* Navigation Action Buttons */}
      <CourseHeaderActions
        frontierIndex={frontierIndex}
        onScrollUp={onScrollUp}
        onScrollDown={onScrollDown}
        onJumpToFrontier={onJumpToFrontier}
      />
    </div>
  );
};
