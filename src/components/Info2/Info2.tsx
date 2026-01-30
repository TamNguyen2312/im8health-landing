import { useIsMobile } from "../../hooks/use-mobile";

export default function Info2() {
	const isMobile = useIsMobile({ breakpoint: 678 });
	return (
		<div className={isMobile ? "overflow-x-hidden" : ""}>
			{/*product_judge-outer pli_outer*/}
			<div
				className={isMobile ? "" : "px-0 py-[56px]"}
				style={
					isMobile
						? {
								paddingBottom: 0,
								paddingTop: 0,
								paddingLeft: 0,
								paddingRight: 0,
							}
						: undefined
				}
			>
				{/*page-width*/}
				<div
					className={`mx-auto max-w-[1340px]! ${isMobile ? "px-6!" : "px-20!"}`}
				>
					{/*pli_flex reversed*/}
					<div
						className={`flex items-center ${isMobile ? "flex-col-reverse flex-wrap gap-4" : "flex-row-reverse gap-[100px]"}`}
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
						<div className="w-full">
							{/*pli_top_text*/}
							<div>
								<p
									className={`my-2 font-nunito leading-[1.3]! text-black ${isMobile ? "text-[16px]!" : "text-[18px]!"} `}
								>
									<strong className="font-bold">
										And it accumulates. Day after day. Week
										after week.
									</strong>
								</p>
								<p
									className={`my-2 font-nunito leading-[1.3]! text-black ${isMobile ? "text-[16px]!" : "text-[18px]!"} `}
								>
									That gallon of fluid your body should be
									draining every 24 hours? It's pooling in
									your stomach, your legs, your face—anywhere
									gravity and tissue structure allow it to
									settle.
								</p>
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
									className={`my-2 font-nunito leading-[1.3]! text-black ${isMobile ? "text-[16px]!" : "text-[18px]!"} `}
								>
									The metabolic waste your cells produce
									overnight? It's still sitting there at noon.
									At dinner. While you're trying to fall
									asleep.
								</p>
								<ul
									className={`my-2 ml-0 pl-0 font-nunito leading-[1.3]! ${isMobile ? "text-[16px]!" : "text-[18px]!"} `}
								>
									<li
										className={`list-none bg-[url('https://trysculptique.com/cdn/shop/files/Vector_7.png?v=1760702839')] bg-[length:20px] bg-no-repeat pl-8 font-nunito font-semibold text-[#a60003] ${isMobile ? "text-[16px]!" : "text-[18px]!"} `}
									>
										That's why you're bloated.
									</li>
									<li
										className={`list-none bg-[url('https://trysculptique.com/cdn/shop/files/Vector_7.png?v=1760702839')] bg-[length:20px] bg-no-repeat pl-8 font-nunito font-semibold text-[#a60003] ${isMobile ? "text-[16px]!" : "text-[18px]!"} `}
									>
										That's why your ankles swell.
									</li>
									<li
										className={`list-none bg-[url('https://trysculptique.com/cdn/shop/files/Vector_7.png?v=1760702839')] bg-[length:20px] bg-no-repeat pl-8 font-nunito font-semibold text-[#a60003] ${isMobile ? "text-[16px]!" : "text-[18px]!"} `}
									>
										That's why you see cellulite.
									</li>
									<li
										className={`list-none bg-[url('https://trysculptique.com/cdn/shop/files/Vector_7.png?v=1760702839')] bg-[length:20px] bg-no-repeat pl-8 font-nunito font-semibold text-[#a60003] ${isMobile ? "text-[16px]!" : "text-[18px]!"} `}
									>
										That's why you feel exhausted and foggy.
									</li>
								</ul>
							</div>

							{/*pli_bottom_text*/}
							<div>
								<p
									className={`my-2 font-nunito leading-[1.3]! text-black ${isMobile ? "text-[16px]!" : "text-[18px]!"} `}
								>
									<strong
										className={`font-bold ${isMobile ? "text-[16px]!" : "text-[18px]!"} `}
									>
										Your cells are literally sitting in
										their own waste—and your body can't
										flush it out.
									</strong>
								</p>
								<p
									className={`my-2 font-nunito leading-[1.3]! text-black ${isMobile ? "text-[16px]!" : "text-[18px]!"} `}
								>
									The longer this goes on, the worse it gets.
									More congestion. More inflammation. More
									pressure on an already compromised system.
								</p>
							</div>
						</div>

						<div className="w-full">
							{isMobile ? (
								<img
									loading="lazy"
									className="w-full"
									src="https://trysculptique.com/cdn/shop/files/ChatGPT_Image_Oct_10_2025_at_03_26_38_PM_2.png?v=1760702096"
								/>
							) : (
								<img
									loading="lazy"
									className="block w-full"
									src="https://trysculptique.com/cdn/shop/files/ChatGPT_Image_Oct_10_2025_at_03_26_38_PM_2.png?v=1760702096"
									alt="sculptique"
								/>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
