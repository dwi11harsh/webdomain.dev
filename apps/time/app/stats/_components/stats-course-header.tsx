/**
 * StatsCourseHeader
 *
 * The top banner section of the stats timeline page.
 * Displays:
 *   - Live status dot + subject label
 *   - Course title (h1)
 *   - Course subtitle
 *   - Navigation action buttons (scroll up/down, jump to frontier)
 *
 * Pure presentational aside from forwarding callbacks to StatsCourseHeaderActions.
 */

import { StatsCourseHeaderActions } from './stats-course-header-actions';

interface StatsCourseHeaderProps {
	subject: string;
	title: string;
	subtitle: string;
	frontierIndex: number;
	onScrollUp: () => void;
	onScrollDown: () => void;
	onJumpToFrontier: () => void;
}

export const StatsCourseHeader = ({
	subject,
	title,
	subtitle,
	frontierIndex,
	onScrollUp,
	onScrollDown,
	onJumpToFrontier,
}: StatsCourseHeaderProps) => {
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
			<StatsCourseHeaderActions
				frontierIndex={frontierIndex}
				onScrollUp={onScrollUp}
				onScrollDown={onScrollDown}
				onJumpToFrontier={onJumpToFrontier}
			/>
		</div>
	);
};

