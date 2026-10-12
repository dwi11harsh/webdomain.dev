import { CourseTimeline } from "../components/timeline/course-timeline";
import { statisticsCourseTimeline } from "../data/stats";

export default function Page() {
	return (
		<main className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 selection:bg-emerald-500 selection:text-white">
			<div className="w-full max-w-7xl mx-auto flex flex-col gap-8">
				<Component />
			</div>
		</main>
	);
}

const Component = () => {
	return <CourseTimeline data={statisticsCourseTimeline} />;
};
