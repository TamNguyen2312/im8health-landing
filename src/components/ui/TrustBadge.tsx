function TrustBadge({ icon, text }: { icon: React.ReactNode; text: string }) {
	return (
		<div className="flex items-center gap-2 text-muted-foreground">
			<span className="text-primary">{icon}</span>
			<span>{text}</span>
		</div>
	);
}

export default TrustBadge;
