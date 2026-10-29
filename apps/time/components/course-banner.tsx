export const CourseBanner = ({
	subject,
	title,
	subtitle,
}: {
	subject: string;
	title: string;
	subtitle: string;
}) => {
	return (
		<>
			<span className={` text-emerald-500 tracking-wide`}>{subject}</span>
			<h1
				className={`text-2xl sm:text-3xl lg:text-4xl tracking-tight text-white my-2 font-bold`}
			>
				{title}
			</h1>
			<p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
				{subtitle}
			</p>
		</>
	);
};
