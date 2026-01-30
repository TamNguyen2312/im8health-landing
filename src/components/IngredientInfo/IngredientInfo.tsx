import { useRef, useState } from "react";
import { ingredients } from "../../data/mock-data";
import { useIsMobile } from "../../hooks/use-mobile";

export default function IngredientInfo() {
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
		<div>
			{/*.product_lymphg-ingr-outer*/}
			<div className="bg-[#f3eee0] px-0 py-[56px]">
				{/*.page-width*/}
				<div className="mx-auto !max-w-[1340px] px-6 md:px-20">
					{/*.product_judge-container*/}
					<div className="mx-auto max-w-[800px]">
						<h2 className="my-4 text-center font-lora text-[32px] leading-[1.3] font-normal">
							<span className="text-[#039869]">
								The 8-Ingredient System
							</span>{" "}
							That Restores What Hormones Once Maintained
						</h2>
						<p className="my-4 text-center font-nunito text-[18px] leading-[1.3] text-black">
							Sculptique is the only formula that addresses ALL 6
							mechanisms of lymphatic dysfunction
							simultaneously—not with symbolic doses, but with
							therapeutic amounts based on clinical research.
							<br />
							Not just moving fluid temporarily. Not just reducing
							inflammation.{" "}
							<strong className="font-bold">
								Complete restoration.
							</strong>
						</p>
					</div>

					{/*.product_lymphg-ingr-table*/}
					<div
						className={`mt-[40px] grid gap-0! overflow-hidden rounded-[12px] border-[0.5px] border-solid border-black bg-white ${
							isMobile ? "grid-cols-1" : "grid-cols-4"
						}`}
					>
						{ingredients.map((ingr, index) => {
							return (
								<div
									key={ingr.id}
									className={`cursor-pointer border-[0.5px] border-black ${
										isMobile ? "p-4" : "p-[24px]!"
									}`}
								>
									<p className="m-0 flex items-center justify-center gap-2 font-nunito text-base text-[#0c7c00]">
										<span>
											<img
												className="block max-w-[16px]"
												src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/check-mark_17013456_2.png?v=1760698419"
											/>
										</span>
										<span>{ingr.benefit}</span>
									</p>

									{/*Desktop image*/}
									{!isMobile && (
										<img
											className="mx-auto my-3 block max-h-[80px] w-auto! max-w-[120px]"
											loading="lazy"
											src={ingr.imageDesktop}
										/>
									)}

									{/*thumb*/}
									<div className="flex items-center justify-between gap-[8px]!">
										{/*Mobile image*/}
										<div
											className={`${isMobile ? "block w-[20%]!" : "hidden"}`}
										>
											<img
												className="mx-auto my-3 block max-h-[80px] w-full max-w-[120px]"
												loading="lazy"
												src={ingr.imageMobile}
											/>
										</div>

										<div
											className={`block ${isMobile ? "w-[70%]" : ""}`}
										>
											<h5
												className={`m-0 ${isMobile ? "text-[14px]" : "text-[16px]"} leading-[1.3] font-semibold!`}
											>
												{ingr.name} ({ingr.dosage})
											</h5>
										</div>

										<div
											ref={(el) => {
												tabRefs.current[index] = el;
											}}
											onClick={() => handleClick(index)}
											className={`block ${isMobile ? "w-[10%]" : ""}`}
										>
											<img
												className="ml-auto block max-w-[24px]"
												src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/weui_arrow-outlined.png?v=1760698626"
											/>
										</div>
									</div>

									{/*content*/}
									<div
										className={`overflow-hidden transition-all duration-300 ease-in-out ${
											isTabOpened(index)
												? "max-h-[500px] opacity-100"
												: "max-h-0 opacity-0"
										}`}
									>
										<div className="pt-[12px]">
											<p className="m-0 font-nunito text-[14px] leading-[1.3] text-black">
												{ingr.description}
											</p>
											<p className="m-0 font-nunito text-[14px] leading-[1.3] text-black">
												{ingr.study &&
													`[Study: ${ingr.study}]`}
											</p>
										</div>
									</div>
								</div>
							);
						})}
					</div>

					{/*.product_lymphg-ingr-table-small*/}
					<div className="mx-auto mt-[40px] max-w-[580px]">
						{!isMobile ? (
							<img
								className="w-full"
								loading="lazy"
								src="//trysculptique.com/cdn/shop/files/Frame_1000003583_2.png?v=1760697982"
							/>
						) : (
							<img
								className="w-full"
								loading="lazy"
								src="//trysculptique.com/cdn/shop/files/Frame_1000003583_3.png?v=1760697982"
							/>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
