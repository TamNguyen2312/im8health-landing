import { useIsMinWidth, useIsMobile } from "../../hooks/use-mobile";
import Banner from "./components/Banner";
import DeliveryArea from "./components/DeliveryArea";
import MainProductReview from "./components/MainProductReview";
import ProductAtcIcon from "./components/ProductAtcIcon";
import ProductImage from "./components/ProductImage";
import ProductInfo from "./components/ProductInfo";
import ProductTabBlockOut from "./components/ProductTabBlockOut";

interface HeroSectionProps {
	onOpenNutritionalPopup: () => void;
}

const HeroSection = ({ onOpenNutritionalPopup }: HeroSectionProps) => {
	const isMobile = useIsMobile({ breakpoint: 678 });
	const is750 = useIsMinWidth({ breakpoint: 750 });
	return (
		<section className="block">
			<div className="py-8">
				<div
					className={`mx-auto max-w-[1340px] px-5 ${is750 ? "px-[5rem]" : ""} `}
				>
					<div
						className={`flex flex-wrap gap-[64px] ${isMobile ? "flex-nowrap gap-[16px]" : ""}`}
					>
						{/* Product Image */}
						<div
							className={`w-full min-[678px]:w-auto min-[678px]:flex-1`}
						>
							<ProductImage onOpenNutritionalPopup={onOpenNutritionalPopup} />
						</div>

						{/* Product Info + Pricing Cards */}
						<div className="flex w-full flex-col min-[678px]:w-auto min-[678px]:flex-1">
							<ProductInfo />
							<DeliveryArea />
							<Banner />
							<ProductAtcIcon />
							<MainProductReview />
							<ProductTabBlockOut />
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default HeroSection;
