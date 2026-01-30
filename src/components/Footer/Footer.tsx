import { useIsMobile } from "../../hooks/use-mobile";

export default function Footer() {
	const isMobile = useIsMobile({ breakpoint: 678 });
	return (
		<div className={isMobile ? "overflow-x-hidden" : ""}>
			{/*product_judge-outer*/}
			<div
				className={`${isMobile ? "py-[32px]" : "py-[56px]"} bg-[#f3eee0]`}
			>
				{/*page-width*/}
				<div
					className={`mx-auto max-w-[1340px]! ${isMobile ? "px-6!" : "px-20!"}`}
				>
					{/*product_text-image*/}
					<div
						className={`flex items-center justify-center ${isMobile ? "flex-wrap gap-0" : "gap-[64px]"}`}
					>
						<div className="flex-1">
							{/*content*/}
							<div>
								{!isMobile && (
									<img
										loading="lazy"
										className="w-full max-w-[350px]"
										src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/Trustpilot_review.png?v=1752480694"
									/>
								)}
								{isMobile && (
									<img
										loading="lazy"
										className="mx-auto block w-full max-w-[250px]"
										src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/Trustpilot_review_1.png?v=1752480694"
									/>
								)}
								<h2
									className={`my-4 font-lora leading-[1.3] font-normal ${isMobile ? "text-[24px]!" : "text-[32px]!"}`}
								>
									Stop Masking Symptoms. Start Restoring Root
									Cause.
								</h2>

								{/* text */}
								<div className="product-text">
									<p className="my-[12px] font-nunito text-[18px] leading-[1.3] text-black">
										You deserve to feel like yourself again.
										To wake up without puffiness. To see
										your ankles. To look in the mirror and
										recognize the vibrant woman staring
										back. To have energy for the people you
										love.
									</p>
									<p className="my-[12px] font-nunito text-[18px] leading-[1.3] text-black">
										You deserve a solution that actually
										works. Not temporary relief. Not symptom
										masking. Complete lymphatic restoration.
									</p>
								</div>

								{isMobile && (
									<img
										loading="lazy"
										className="w-full"
										src="//trysculptique.com/cdn/shop/files/before-min_png.png?v=1760688928"
									/>
								)}

								{/* product_text-image-points */}
								<div className="px-0 py-px"></div>

								{/* button container */}
								<div
									className={`mt-[24px] max-w-[495px] ${isMobile ? "mx-auto" : ""}`}
								>
									<a
										href="https://pay.trysculptique.com/lymphatic/checkout"
										className={`cursor-pointer rounded bg-black text-center font-nunito leading-[1.3] text-white! no-underline transition-all duration-200 hover:opacity-80 ${isMobile ? "block p-[16px] text-[16px]" : "inline-block px-[80px] py-[18px] text-[18px]"}`}
									>
										Try Lymphatic Drainage Risk-Free
									</a>

									<p className="mt-[16px] flex items-center justify-center gap-[16px] font-nunito text-[16px] leading-[1.3] text-black">
										<span>
											<img
												className="w-[24px]!"
												src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/60-days_11622780_1_1.png?v=1752388395"
											/>
										</span>
										<span>60-Day Money-Back Guarantee</span>
									</p>
								</div>
							</div>
						</div>

						{!isMobile && (
							<div className="w-full flex-1">
								<img
									loading="lazy"
									className="w-full"
									src="//trysculptique.com/cdn/shop/files/before-min_png.png?v=1760688928"
								/>
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
