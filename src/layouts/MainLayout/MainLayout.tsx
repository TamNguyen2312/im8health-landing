import { useState } from "react";
import { Outlet } from "react-router";
import BloatingSection from "../../components/BloatingSection";
import ExpertInfo from "../../components/ExpertInfo";
import FAQ from "../../components/FAQ";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import HeroSection from "../../components/HeroSection";
import NutritionalPopup from "../../components/HeroSection/components/NutritionalPopup/NutritionalPopup";
import Info1 from "../../components/Info1";
import Info2 from "../../components/Info2";
import IngredientInfo from "../../components/IngredientInfo";
import NothingInfo from "../../components/NothingInfo";
import ReviewArea from "../../components/ReviewArea";
import ShopIcon from "../../components/ShopIcon";
import SlideSection from "../../components/SlideSection";
import SlideVideo from "../../components/SlideVideo";
import Statistic from "../../components/Statistic";

export default function MainLayout() {
	const [isNutritionalPopupOpen, setIsNutritionalPopupOpen] = useState(false);

	return (
		<div>
			<Header />
			<div className="min-h-screen">
				<HeroSection
					onOpenNutritionalPopup={() => setIsNutritionalPopupOpen(true)}
				/>
				<NutritionalPopup
					isOpen={isNutritionalPopupOpen}
					onClose={() => setIsNutritionalPopupOpen(false)}
				/>
				<SlideSection />
				<BloatingSection />
				<Info1 />
				<Info2 />
				<NothingInfo />
				<IngredientInfo />
				<ReviewArea />
				<ShopIcon />
				<ExpertInfo />
				<SlideVideo />
				<FAQ />
				<Statistic />
				<Footer />
				<Outlet />
			</div>
		</div>
	);
}
