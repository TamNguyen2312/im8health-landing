import { useIsMobile } from "../../hooks/use-mobile";

export default function Info1() {
	const isMobile = useIsMobile({ breakpoint: 678 });
	return (
		<div className={isMobile ? "overflow-x-hidden" : ""}>
			{/*product_judge-outer*/}
			<div
				className="mt-[-16px] p-0"
				style={
					isMobile
						? {
								paddingLeft: 32,
								paddingRight: 32,
								paddingTop: 0,
								paddingBottom: 0,
								marginTop: 0,
							}
						: undefined
				}
			></div>

			{/*page-width*/}
			<div
				className={`mx-auto max-w-[1340px]! ${isMobile ? "px-6!" : "px-20!"}`}
			>
				{/*top-padding*/}
				<div
					className="mx-auto mb-[40px] max-w-[800px]"
					style={isMobile ? { marginBottom: 24 } : undefined}
				>
					<h2
						className={`my-4 text-center font-lora leading-[1.3]! font-normal ${isMobile ? "text-[24px]!" : "text-[32px]!"} `}
					>
						Your{" "}
						<span
							className={`text-[#039869]! ${isMobile ? "text-[24px]!" : "text-[32px]!"}`}
						>
							Hidden
						</span>{" "}
						Drainage System
					</h2>
				</div>

				{/*pli_flex*/}
				<div
					className={`flex items-center ${isMobile ? "flex-col-reverse flex-wrap gap-4" : "gap-[100px]"}`}
					style={
						isMobile
							? {
									alignItems: "center",
									flexDirection: "column-reverse",
									gap: 16,
								}
							: undefined
					}
				>
					<div>
						{/*pli_top_text*/}
						<div>
							<p
								className={`my-2 font-nunito leading-[1.3]! text-black ${isMobile ? "text-[16px]!" : "text-[18px]!"} `}
							>
								Your lymphatic system is your body's internal
								cleaning crew—a network of vessels that
								processes{" "}
								<strong
									className={`font-bold ${isMobile ? "text-[16px]!" : "text-[18px]!"} `}
								>
									3-4 liters of cellular waste and excess
									fluid every single day.
								</strong>
							</p>

							<p
								className={`my-2 font-nunito leading-[1.3]! text-black ${isMobile ? "text-[16px]!" : "text-[18px]!"} `}
							>
								When it's working properly, you don't even know
								it exists.
							</p>

							<ul
								className={`my-2 ml-0 pl-0 font-nunito leading-[1.3]! ${isMobile ? "text-[16px]!" : "text-[18px]!"} `}
							>
								<li
									className={`list-none bg-[url('https://trysculptique.com/cdn/shop/files/check-mark_17013456_2_1.png?v=1760702838')] bg-[length:20px] bg-no-repeat pl-8 font-nunito font-semibold text-[#0c7c00] ${isMobile ? "text-[16px]!" : "text-[18px]!"} `}
								>
									Waste gets drained away
								</li>
								<li
									className={`list-none bg-[url('https://trysculptique.com/cdn/shop/files/check-mark_17013456_2_1.png?v=1760702838')] bg-[length:20px] bg-no-repeat pl-8 font-nunito font-semibold text-[#0c7c00] ${isMobile ? "text-[16px]!" : "text-[18px]!"} `}
								>
									Fluid stays balanced.
								</li>
								<li
									className={`list-none bg-[url('https://trysculptique.com/cdn/shop/files/check-mark_17013456_2_1.png?v=1760702838')] bg-[length:20px] bg-no-repeat pl-8 font-nunito font-semibold text-[#0c7c00] ${isMobile ? "text-[16px]!" : "text-[18px]!"} `}
								>
									Your body feels light and energized.
								</li>
							</ul>
						</div>

						{/*pli_pink_text*/}
						<div
							className="rounded-lg bg-[#ffe3e3]"
							style={
								isMobile
									? {
											margin: "12px 0",
											padding: "8px 16px",
											borderRadius: 8,
										}
									: {
											margin: "24px 0",
											padding: "8px 16px",
											borderRadius: 8,
										}
							}
						>
							<p
								className={`my-2 font-nunito leading-[1.3]! text-black ${isMobile ? "text-[16px]!" : "text-[18px]!"}`}
							>
								But after age 35, declining estrogen hijacks
								this system's ability to function.
							</p>
						</div>

						{/*pli_bottom_text*/}
						<div>
							<ul
								className={`my-2 ml-0 pl-0 font-nunito leading-[1.3]! ${isMobile ? "text-[16px]!" : "text-[18px]!"} `}
							>
								<li
									className={`list-none bg-[url('https://trysculptique.com/cdn/shop/files/Vector_7.png?v=1760702839')] bg-[length:20px] bg-no-repeat pl-8 font-nunito font-semibold text-[#a60003] ${isMobile ? "text-[16px]!" : "text-[18px]!"} `}
								>
									Vessel pumping weakens.
								</li>
								<li
									className={`list-none bg-[url('https://trysculptique.com/cdn/shop/files/Vector_7.png?v=1760702839')] bg-[length:20px] bg-no-repeat pl-8 font-nunito font-semibold text-[#a60003] ${isMobile ? "text-[16px]!" : "text-[18px]!"} `}
								>
									One-way valves fail.
								</li>
								<li
									className={`list-none bg-[url('https://trysculptique.com/cdn/shop/files/Vector_7.png?v=1760702839')] bg-[length:20px] bg-no-repeat pl-8 font-nunito font-semibold text-[#a60003] ${isMobile ? "text-[16px]!" : "text-[18px]!"} `}
								>
									Protein clogs form.
								</li>
								<li
									className={`list-none bg-[url('https://trysculptique.com/cdn/shop/files/Vector_7.png?v=1760702839')] bg-[length:20px] bg-no-repeat pl-8 font-nunito font-semibold text-[#a60003] ${isMobile ? "text-[16px]!" : "text-[18px]!"} `}
								>
									Vessel walls become leaky.
								</li>
							</ul>

							<p
								className={`my-2 font-nunito leading-[1.3]! text-black ${isMobile ? "text-[16px]!" : "text-[18px]!"} `}
							>
								Instead of processing and removing waste, it
								backs up in your tissues.
							</p>
						</div>
					</div>

					<div className="w-full">
						{isMobile ? (
							<img
								loading="lazy"
								className="w-full"
								src="https://trysculptique.com/cdn/shop/files/Frame_1484580366_1.png?v=1760701546"
							/>
						) : (
							<img
								loading="lazy"
								className="block w-full"
								src="https://trysculptique.com/cdn/shop/files/Frame_1484580366_1.png?v=1760701546"
								alt="sculptique"
							/>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
