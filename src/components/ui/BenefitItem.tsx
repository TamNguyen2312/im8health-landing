export default function BenefitItem({ text }: { text: string }) {
	return (
		<div className="flex items-center gap-3">
			<div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary">
				<Check className="h-4 w-4 text-primary-foreground" />
			</div>
			<span className="font-medium text-foreground">{text}</span>
		</div>
	);
}
