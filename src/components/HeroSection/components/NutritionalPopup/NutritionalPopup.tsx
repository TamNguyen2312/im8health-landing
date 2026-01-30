import { useEffect } from "react";
import { useIsMobile } from "../../../../hooks/use-mobile";

interface NutritionalPopupProps {
	isOpen: boolean;
	onClose: () => void;
}

const FEATURES = [
	"Made & produced in the USA",
	"100% Natural Ingredients",
	"60-Day Money-Back Guarantee",
	"Free Shipping",
];

export default function NutritionalPopup({
	isOpen,
	onClose,
}: NutritionalPopupProps) {
	const isMobile = useIsMobile({ breakpoint: 678 });
	useEffect(() => {
		if (isOpen) {
			document.body.style.overflow = "auto";
		}
		return () => {
			document.body.style.overflow = "auto";
		};
	}, [isOpen]);

	if (!isOpen) return null;

	return (
		<div
			className="fixed inset-0 top-0 left-0 z-[99999] flex h-full w-full items-center justify-center bg-[#000000b3] p-4"
			onClick={onClose}
		>
			<div
				className="relative max-h-[90vh] w-full max-w-[450px] overflow-y-auto rounded-[12px] bg-[#fff]! p-[16px] shadow-xl"
				onClick={(e) => e.stopPropagation()}
			>
				{/* Close Button */}
				<span
					className="absolute top-[8px] right-[8px] inline-block w-[24px] rotate-45 cursor-pointer rounded-[50%] border border-solid border-[#d5416e]"
					onClick={onClose}
				>
					<img
						src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/Button_To_Expand.png?v=1752069152"
						alt="Close"
						className="w-full"
					/>
				</span>

				{/* Title */}
				<h2
					className={`mx-0 mt-0 mb-[16px] text-center font-lora ${isMobile ? "text-[24px]" : "text-[28px]"} leading-[1.4em] font-[400]`}
				>
					Nutritional Information
				</h2>

				{/* Nutrition Facts Image */}
				<div className="mb-6">
					<img
						src="//trysculptique.com/cdn/shop/files/ingredients-min.png?v=1758713223"
						alt="Supplement Facts"
						className="mx-auto w-full max-w-[500px]"
					/>
				</div>

				{/* CTA Button */}
				<div
					className={`mx-0 my-[16px] block cursor-pointer rounded-[8px] bg-[#000] p-[20px] text-center text-[16px]! text-[#fff]! ${isMobile ? "p-[18px] text-[16px]" : "text-[28px]"}`}
				>
					Try Lymphatic Drainage Risk-Free
				</div>

				{/* Features List */}
				<div
					className={`flex flex-wrap gap-[12px] ${isMobile ? "justify-start" : "justify-center"}`}
				>
					{FEATURES.map((feature, index) => (
						<div
							key={index}
							className="flex items-center gap-[4px]"
						>
							<div className="flex w-[16px]">
								<img
									src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/Mark_Icon_ce1ad4c9-5ec0-4162-969e-b565980ab82b.png?v=1752127285"
									className="w-full"
								/>
							</div>
							<div>
								<p className="m-0 font-nunito text-[12px]! leading-[1.3em] text-[#000]!">
									{feature}
								</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
