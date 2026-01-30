interface ReviewHistogramProps {
	count: number;
	total: number;
	className?: string;
}

export default function ReviewHistogram({
	count,
	total,
	className,
}: ReviewHistogramProps) {
	return (
		<div
			className={`relative h-[14px] w-[140px] bg-[#eee] ${className ?? ""}`}
		>
			<div
				className="h-full bg-primary"
				style={{
					width: `${total > 0 ? (count / total) * 100 : 0}%`,
				}}
			></div>
		</div>
	);
}
