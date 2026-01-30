import { cn } from "../../lib/utils";

interface LogoProps {
	className?: string;
}

export default function Logo({ className }: LogoProps) {
	return (
		<img
			className={cn(className)}
			src="//trysculptique.com/cdn/shop/files/gempages_567005027885909033-610eea12-3864-40f1-b0bb-802237c7296c.png?v=1756727579"
			alt="Sculptique Logo"
		/>
	);
}
