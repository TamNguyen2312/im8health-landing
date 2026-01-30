import { useIsMobile } from "../../hooks/use-mobile";

export default function Statistic() {
	const isMobile = useIsMobile({ breakpoint: 678 });
	return (
		<div className={isMobile ? "overflow-x-hidden" : ""}>
			{/*product_judge-outer*/}
			<div className={isMobile ? "py-[32px]" : "py-[56px]"}>
				{/*page-width*/}
				<div
					className={`mx-auto !max-w-[1340px] ${isMobile ? "px-6!" : "px-20!"}`}
				>
					{/*product_stats-outer*/}
					<div
						className={`flex items-center ${
							isMobile
								? "flex-col-reverse flex-wrap text-center"
								: ""
						}`}
					>
						<div className="flex-1">
							{/*content*/}
							<div className={isMobile ? "p-[16px]" : "p-[32px]"}>
								<h2
									className={`my-4 font-lora leading-[1.3] font-normal ${
										isMobile ? "text-[24px]" : "text-[32px]"
									}`}
								>
									We’re On A Mission To Help 100,000,000 Women
									Visibly, Naturally Get Rid Of Bloating…And
									Feel Like Themselves Again
								</h2>
								<div>
									<p className="my-[12px] font-nunito text-[18px] leading-[1.3] text-black">
										Here's where we're at right now:
									</p>
								</div>

								{isMobile && (
									<img
										loading="lazy"
										className="w-full"
										src="//trysculptique.com/cdn/shop/files/Frame_1000003537.jpg?v=1760943777"
									/>
								)}

								{!isMobile && (
									<img
										loading="lazy"
										src="//trysculptique.com/cdn/shop/files/numbdeskt-min_png.png?v=1760942458"
									/>
								)}

								{isMobile && (
									<img
										loading="lazy"
										className="w-full"
										src="//trysculptique.com/cdn/shop/files/numbmob-min_png.png?v=1760942458"
									/>
								)}
							</div>
						</div>

						{/*media*/}
						{!isMobile && (
							<div className="flex-1 self-stretch">
								<img
									className="h-full w-full rounded-[12px] object-cover"
									loading="lazy"
									src="//trysculptique.com/cdn/shop/files/Frame_1000003537.jpg?v=1760943777"
								/>
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
