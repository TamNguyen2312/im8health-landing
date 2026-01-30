import { useIsMobile } from "../../hooks/use-mobile";

export default function ExpertInfo() {
	const isMobile = useIsMobile({ breakpoint: 678 });
	return (
		<div className={isMobile ? "overflow-x-hidden" : ""}>
			{/*mobileGrey*/}
			<div className={isMobile ? "bg-[#f7f7f7] py-[32px]" : "py-[56px]"}>
				{/*page-width*/}
				<div
					className={`mx-auto !max-w-[1340px] ${isMobile ? "px-6!" : "px-20!"}`}
				>
					{/*product_expert-outer*/}
					<div
						className={`overflow-hidden rounded-[12px] ${
							isMobile
								? "flex flex-col-reverse flex-wrap bg-white"
								: "flex bg-[#f7f7f7]"
						}`}
					>
						{/*content-left*/}
						<div className="flex-1">
							<div className={isMobile ? "p-[16px]" : "p-[32px]"}>
								<p className="m-0 font-nunito text-base leading-[1.3] text-[#737373]">
									July 4th, 2025
								</p>

								<h2
									className={`my-4 font-lora leading-[1.3] font-normal ${
										isMobile ? "text-[24px]" : "text-[32px]"
									}`}
								>
									Expert Advice from Dr. Emily Chen of a
									Premier New York Skin Clinic
								</h2>

								<div className="product-text">
									<p className="my-3 font-nunito text-[18px] leading-[1.3] text-black">
										“Your nutrition plays a powerful role in
										your appearance. If your body is missing
										key vitamins and nutrients, it can’t
										process fat and upkeep healthy
										connective tissue, which is why
										unprocessed fat flows up and starts
										pushing up against your skin, forming
										bumps you know as cellulite.
									</p>
									<p className="my-3 font-nunito text-[18px] leading-[1.3] text-black">
										SmoothSkin by Sculptique™ contains
										ingredients that are scientifically
										proven to enhance microcirculation,
										boost lymphatic drainage, and reduce
										inflammation, which restores your tissue
										and breaks down the fat cells in your
										skin.”
									</p>
								</div>

								<div
									className={
										isMobile ? "mt-[16px]" : "mt-[24px]"
									}
								>
									<a
										href="https://pay.trysculptique.com/lymphatic/checkout"
										className={`cursor-pointer rounded bg-black text-center font-nunito leading-[1.3] text-white! no-underline transition-all duration-200 hover:opacity-80 ${
											isMobile
												? "block p-[16px] text-[16px]"
												: "inline-block px-[80px] py-[18px] text-[18px]"
										}`}
									>
										Try Lymphatic Drainage Risk-Free
									</a>

									<p className="mt-[16px] flex items-center justify-center gap-[16px] font-nunito text-[16px] leading-[1.3] text-black">
										<span className="inline-block w-[24px]!">
											<img src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/60-days_11622780_1_1.png?v=1752388395" />
										</span>
										<span>60-Day Money-Back Guarantee</span>
									</p>
								</div>
							</div>
						</div>

						{/*product_expert-media*/}
						<div className="flex-1 self-stretch">
							<img
								className="h-full w-full rounded-[12px] object-cover"
								loading="lazy"
								src="//trysculptique.com/cdn/shop/files/greendeskt-min.png?v=1758713213"
							/>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
