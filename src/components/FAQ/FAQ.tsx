import { useRef, useState } from "react";
import { faqItems } from "../../data/mock-data";
import { useIsMobile } from "../../hooks/use-mobile";

export default function FAQ() {
	const [openedTabs, setOpenedTabs] = useState<number[]>([]);
	const tabRefs = useRef<(HTMLDivElement | null)[]>([]);

	const handleClick = (tabIndex: number) => {
		if (openedTabs.includes(tabIndex) && tabRefs.current[tabIndex]) {
			tabRefs.current[tabIndex]?.scrollIntoView({
				behavior: "smooth",
				block: "nearest",
			});
		}

		setOpenedTabs((prev) =>
			prev.includes(tabIndex)
				? prev.filter((i) => i !== tabIndex)
				: [...prev, tabIndex]
		);
	};

	const isTabOpened = (tabIndex: number) => openedTabs.includes(tabIndex);
	const isMobile = useIsMobile({ breakpoint: 678 });

	return (
		<div className={isMobile ? "overflow-x-hidden" : ""}>
			{/* outer */}
			<div className={isMobile ? "bg-[#f7f7f7] py-[32px]" : "py-[56px]"}>
				{/* page-width */}
				<div
					className={`mx-auto max-w-[1340px] ${isMobile ? "px-6" : "px-20"}`}
				>
					<h2
						className={`my-4 text-center font-lora leading-[1.3] font-normal ${
							isMobile ? "text-[24px]" : "text-[32px]"
						}`}
					>
						Frequently Asked Questions
					</h2>

					{/* product_faq-container */}
					<div className="mx-auto max-w-[824px] overflow-hidden rounded-[16px] bg-gradient-to-b from-white to-[#f3eee0] p-[32px]">
						{faqItems.map((item, index) => {
							const opened = isTabOpened(index);

							return (
								/* product_faq-box */
								<div
									key={item.id ?? index}
									ref={(el) => {
										tabRefs.current[index] = el;
									}}
									className="cursor-pointer border-b border-white px-[24px] py-[20px] last:border-b-0"
									onClick={() => handleClick(index)}
									role="button"
									tabIndex={0}
									onKeyDown={(e) => {
										if (e.key === "Enter" || e.key === " ")
											handleClick(index);
									}}
								>
									{/* thumb */}
									<div className="flex items-center justify-between gap-3">
										<p className="m-0 font-nunito text-[18px] leading-[1.3] text-black">
											{item.question}
										</p>

										{/* arrow-icon */}
										<svg
											className={`w-[16px] transition-all duration-500 ease-in-out ${
												opened
													? "rotate-180"
													: "rotate-0"
											}`}
											xmlns="http://www.w3.org/2000/svg"
											viewBox="0 0 512 512"
											aria-hidden="true"
										>
											<path d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z" />
										</svg>
									</div>

									{/* content */}
									<div
										className={`overflow-hidden transition-all duration-900 ease-in-out ${
											opened
												? "max-h-[1000px] opacity-100 delay-150"
												: "max-h-0 opacity-95 delay-0"
										}`}
									>
										<div className="space-y-3 pt-[16px]">
											{Array.isArray(item.answer) ? (
												item.answer.map(
													(p: string, i: number) => (
														<p
															key={i}
															className="m-0 font-nunito text-[16px] leading-[1.3] text-black"
														>
															{p}
														</p>
													)
												)
											) : (
												<p className="m-0 font-nunito text-[16px] leading-[1.3] text-black">
													{item.answer}
												</p>
											)}
										</div>
									</div>
								</div>
							);
						})}
					</div>

					{/* btn-container */}
					<div className="mt-[24px] text-center">
						<a
							href="https://pay.trysculptique.com/lymphatic/checkout"
							className="inline-block cursor-pointer rounded bg-black px-[80px] py-[18px] text-center font-nunito text-[18px] leading-[1.3] text-white! no-underline transition-all duration-200 hover:opacity-80"
						>
							Try Lymphatic Drainage Risk-Free
						</a>

						<p className="mt-[16px] flex items-center justify-center gap-[16px] font-nunito text-[16px] leading-[1.3em] text-[#000]">
							<span className="inline-block w-[24px]!">
								<img
									className="w-full"
									src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/60-days_11622780_1_1.png?v=1752388395"
								/>
							</span>
							<span>60-Day Money-Back Guarantee</span>
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}
