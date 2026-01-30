import Logo from "../Logo";

export default function Header() {
	return (
		<header>
			<div className="p-3 text-center">
				{/* Main Header - Logo */}
				<Logo className="mx-auto block w-40" />
			</div>
		</header>
	);
}
