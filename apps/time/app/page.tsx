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

const guidelines = `
Things I don't like:

1. the name Component is too generic
2. the imports use ../../ instead of alias
3. the actual course-timeline.tsx and other components inside components/timeline are too big and I have started to break down the entire thing and started making it to another route stored in app/stats/ this is an example and the one you need to actually build upon


Things I do like from existing app/page.tsx:
1. I like the design and nothing to be changed from it
2. do not change the logic

Things to do:
1. you need start breaking down the existing app/page.tsx and write it to app/stats/page.tsx
2. break down each component into smaller components
3. keep the logic same
4. if some hook is unneccessary then use function for it like the one I have stored in utils/
5. use "use client" in the smallest component
6. Every name should make it obvious the use
7. for now do not change the existing app/page.tsx, just make changes to stats route

`;
