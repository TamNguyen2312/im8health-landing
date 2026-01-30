import { useState } from "react";
import { pricingOptions } from "../../../../data/mock-data";
import CTAButton from "./components/CTAButton";
import DeliveryInfo from "./components/DeliveryInfo";
import PaymentMethod from "./components/PaymentMethod";
import PricingCards from "./components/PricingCards";
import SubscriptionInfo from "./components/SubscriptionInfo";

export default function DeliveryArea() {
	const [selectedId, setSelectedId] = useState("5-bottles");
	const selectedOption = pricingOptions.find(
		(option) => option.id === selectedId
	);

	const handleSelectOption = (id: string) => {
		setSelectedId(id);
	};

	return (
		<>
			{/*Pricing Cards*/}
			<PricingCards
				selectedId={selectedId}
				handleSelectOption={handleSelectOption}
			/>
			<DeliveryInfo />
			<CTAButton />
			<SubscriptionInfo selectedOption={selectedOption} />
			<PaymentMethod />
		</>
	);
}
