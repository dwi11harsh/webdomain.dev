import { Cascadia_Code } from 'next/font/google';
import { statisticsCourseTimeline } from '@/data/stats';
import { StatsCourseTimeline } from './_components/stats-course-timeline';

const cascadiaCode = Cascadia_Code({
	subsets: ['latin'],
	display: 'swap',
});

/**
 * StatsPage
 *
 * Server component entry point for the /stats route.
 * Applies the Cascadia Code font and the dark page shell, then
 * delegates all interactive rendering to StatsCourseTimeline.
 */
const StatsPage = () => {
	return (
		<main
			className={`${cascadiaCode.className} min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 selection:bg-emerald-500 selection:text-white`}
		>
			<div className="w-full max-w-7xl mx-auto flex flex-col gap-8">
				<StatsCourseTimeline data={statisticsCourseTimeline} />
			</div>
		</main>
	);
};

export default StatsPage;
