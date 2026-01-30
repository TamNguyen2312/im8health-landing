import { useRef, useState } from "react";

export default function ProductTabBlockOut() {
	const [openedTab, setOpenedTab] = useState<number>(-1);
	const tabRefs = useRef<(HTMLDivElement | null)[]>([]);

	const handleClick = (tabIndex: number) => {
		if (openedTab === tabIndex && tabRefs.current[tabIndex]) {
			tabRefs.current[tabIndex]?.scrollIntoView({
				behavior: "smooth",
				block: "nearest",
			});
		}
		setOpenedTab(openedTab === tabIndex ? -1 : tabIndex);
	};

	const isTabOpened = (tabIndex: number) => openedTab === tabIndex;

	return (
		<div className="mt-[16px]">
			{/* Tab 1: Ingredients */}
			<div
				ref={(el) => {
					tabRefs.current[0] = el;
				}}
				className={`mb-[16px] ${isTabOpened(0) ? "border-[#039869]" : "border-[#d2d2d2]"} cursor-pointer rounded-[32px] border border-solid p-[16px] transition-colors duration-300`}
			>
				{/* Thumb */}
				<div
					onClick={() => handleClick(0)}
					className="flex items-center justify-between gap-[12px]"
				>
					<p className="m-0 font-nunito text-[16px] leading-[1.3em] text-black">
						Ingredients proven by science
					</p>
					<span className="flex h-[24px] w-[24px] flex-shrink-0 items-center justify-center">
						<img
							className={`w-full transition-transform duration-300 ease-in-out ${isTabOpened(0) ? "rotate-45" : "rotate-0"}`}
							src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/Button_To_Expand_1_8a6027c0-281a-4c6b-8881-60673c7255ec.png?v=1758716844"
							alt="Toggle"
						/>
					</span>
				</div>

				{/* Content - Smooth accordion animation */}
				<div
					className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${isTabOpened(0) ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
				>
					<div className="min-h-0 overflow-hidden">
						<div className="pt-[16px]">
							<p className="m-0 mb-[12px] font-nunito text-[16px] leading-[1.3em] tracking-normal text-black">
								<strong className="font-bold">
									Sculptique Ingredients:
								</strong>
							</p>
							<ul className="my-[1em] block list-disc! pl-[40px] text-[16px] tracking-[0.06rem]">
								<li className="list-item">
									<strong className="font-bold">
										Echinacea purpurea Extract
									</strong>
									– Known for its anti-inflammatory
									properties, it may support skin health.
								</li>
								<li className="list-item">
									<strong className="font-bold">
										Dandelion Extract
									</strong>
									– Traditionally used as a diuretic, it may
									help reduce water retention.
									<br />
									<strong className="font-bold">
										Burdock Powder
									</strong>
									– Contains antioxidants that may promote
									skin clarity.
								</li>
								<li className="list-item">
									<strong className="font-bold">
										Cleavers Extract
									</strong>
									– Believed to support lymphatic drainage and
									detoxification.
								</li>
								<li className="list-item">
									<strong className="font-bold">Rutin</strong>{" "}
									– A flavonoid that may strengthen blood
									vessels and improve circulation.
								</li>
								<li className="list-item">
									<strong className="font-bold">
										Bromelain Powder
									</strong>
									– An enzyme from pineapple that may reduce
									inflammation and support tissue repair.
								</li>
								<li className="list-item">
									<strong className="font-bold">
										Lemon Powder
									</strong>
									– Rich in vitamin C, it may aid in collagen
									production and skin rejuvenation.
								</li>
								<li className="list-item">
									<strong className="font-bold">
										Kelp Extract
									</strong>
									– A source of iodine and minerals that may
									support skin metabolism.
								</li>
							</ul>
							<p className="m-0 mb-[12px] font-nunito text-[16px] leading-[1.3em] tracking-normal text-black last:mb-0">
								These natural ingredients work together to
								reduce puffiness, bloating, fluid retention.
							</p>
						</div>
					</div>
				</div>
			</div>

			{/* Tab 2: How does it work */}
			<div
				ref={(el) => {
					tabRefs.current[1] = el;
				}}
				className={`mb-[16px] ${isTabOpened(1) ? "border-[#039869]" : "border-[#d2d2d2]"} cursor-pointer rounded-[32px] border border-solid p-[16px] transition-colors duration-300`}
			>
				{/* Thumb */}
				<div
					onClick={() => handleClick(1)}
					className="flex items-center justify-between gap-[12px]"
				>
					<p className="m-0 font-nunito text-[16px] leading-[1.3em] text-black">
						How does it actually work?
					</p>
					<span className="flex h-[24px] w-[24px] flex-shrink-0 items-center justify-center">
						<img
							className={`w-full transition-transform duration-300 ease-in-out ${isTabOpened(1) ? "rotate-45" : "rotate-0"}`}
							src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/Button_To_Expand_1_8a6027c0-281a-4c6b-8881-60673c7255ec.png?v=1758716844"
							alt="Toggle"
						/>
					</span>
				</div>

				<div
					className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${isTabOpened(1) ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
				>
					<div className="min-h-0 overflow-hidden">
						<div className="pt-[16px]">
							<p className="m-0 mb-[12px] font-nunito text-[16px] leading-[1.3em] tracking-normal text-black last:mb-0">
								Sculptique works by improving blood flow and
								supporting lymphatic drainage to reduce fluid
								buildup that causes puffiness, inflammation, and
								water retention. It also reduces inflammation
								and boosts collagen production to help skin
								become firmer and smoother.
							</p>
						</div>
					</div>
				</div>
			</div>

			{/* Tab 3: Shipping and returns */}
			<div
				ref={(el) => {
					tabRefs.current[2] = el;
				}}
				className={`mb-[16px] ${isTabOpened(2) ? "border-[#039869]" : "border-[#d2d2d2]"} cursor-pointer rounded-[32px] border border-solid p-[16px] transition-colors duration-300`}
			>
				{/* Thumb */}
				<div
					onClick={() => handleClick(2)}
					className="flex items-center justify-between gap-[12px]"
				>
					<p className="m-0 font-nunito text-[16px] leading-[1.3em] text-black">
						Shipping and returns
					</p>
					<span className="flex h-[24px] w-[24px] flex-shrink-0 items-center justify-center">
						<img
							className={`w-full transition-transform duration-300 ease-in-out ${isTabOpened(2) ? "rotate-45" : "rotate-0"}`}
							src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/Button_To_Expand_1_8a6027c0-281a-4c6b-8881-60673c7255ec.png?v=1758716844"
							alt="Toggle"
						/>
					</span>
				</div>

				{/* Content - Smooth accordion animation */}
				<div
					className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${isTabOpened(2) ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
				>
					<div className="min-h-0 overflow-hidden">
						<div className="pt-[16px]">
							<p className="m-0 mb-[12px] font-nunito text-[16px] leading-[1.3em] tracking-[0] text-black">
								All of Sculptique orders get FREE shipping
								straight from our USA warehouse. Orders are
								usually shipped out within 1-2 working days, and
								you should receive the order within 3-7 working
								days for domestic USA orders, and within 10
								working days for International orders.
							</p>

							<p className="m-0 mb-[12px] font-nunito text-[16px] leading-[1.3em] tracking-[0] text-black last:mb-0">
								We also offer a 60-day money back guarantee - if
								you are unsatisfied with our product, you can
								take advantage of our guarantee and ship back
								the product to us to get your return within 60
								days of receiving your order.
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
