import { productNothings } from "../../data/mock-data";
import { useIsMobile } from "../../hooks/use-mobile";

export default function NothingInfo() {
	const isMobile = useIsMobile({ breakpoint: 678 });
	return (
		<div className={isMobile ? "overflow-x-hidden" : ""}>
			{/*outer how nothing*/}
			<div className="mb-[35px] bg-[#f7f2e7] pt-0 pb-[70px] text-center font-inter-sans text-[28px] font-bold text-[#1c1b1b]">
				{/*page-width*/}
				<div
					className={`mx-auto max-w-[1340px]! ${isMobile ? "px-6!" : "px-20!"}`}
				>
					{/*product_judge-container*/}
					<div className="mx-auto max-w-[800px]">
						<h2
							className={`my-4 text-center font-lora leading-[1.3] font-normal ${isMobile ? "text-[24px]!" : "text-[32px]"}`}
						>
							Why Nothing Has{" "}
							<span className="text-[#039869]">Worked</span>
						</h2>
						<p
							className={`my-4 text-center leading-[1.3] text-black ${isMobile ? "text-[16px]!" : "text-[18px]"}`}
						></p>
					</div>

					{/*.product_why-bloating-grid*/}
					<div
						className={`mt-10 ${isMobile ? "mb-6 grid gap-2" : "flex gap-4"}`}
					>
						{productNothings.map((item) => {
							return (
								<div
									key={item.id}
									className="w-full overflow-hidden rounded-[6px]"
								>
									<div>
										<img
											className="w-full"
											src={item.imageUrl}
											alt={item.title}
										/>
									</div>
									<div
										className={`bg-[#f7f7f7] text-center ${isMobile ? "p-3" : "p-6"}`}
									>
										<h4 className="m-0 font-lora text-[20px] leading-[1.3] font-normal break-words">
											{item.title}
										</h4>
										<div
											className={`mt-6 min-h-auto overflow-hidden rounded-[6px] bg-[#ffe3e3] ${isMobile ? "mt-[16px] px-2 py-1" : "px-[16px] py-[8px]"}`}
										>
											<p className="m-0 flex items-center justify-center gap-[6px] font-nunito text-base leading-[1.3] font-semibold text-black">
												<span>
													{item.firstSentence}
												</span>

												<span className="block max-w-[24px]">
													<img
														className="w-full"
														loading="lazy"
														src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/Vector_6.png?v=1760696853"
													/>
												</span>
											</p>
											<p className="mx-0 mt-3 mb-0 font-nunito text-[16px] leading-[1.3] text-black">
												{item.content}
											</p>
										</div>
									</div>
								</div>
							);
						})}
					</div>

					{/*.product_why-note-image*/}
					<div
						className="m-auto w-full max-w-[920px]"
						style={
							isMobile
								? {
										display: "flex",
										justifyContent: "space-around",
										width: "100%",
										maxWidth: 920,
										margin: "auto",
									}
								: undefined
						}
					>
						{isMobile ? (
							<img
								className="w-full max-w-[420px]"
								loading="lazy"
								src="//trysculptique.com/cdn/shop/files/Frame_1000003583_1.png?v=1760694176"
							/>
						) : (
							<img
								className="block w-full"
								loading="lazy"
								src="//trysculptique.com/cdn/shop/files/Group_7207_1.png?v=1760694176"
							/>
						)}
					</div>

					{/*btn_container centered 2222*/}
					<div className="mt-[24px] text-center">
						<a
							href="https://pay.trysculptique.com/lymphatic/checkout"
							className="inline-block cursor-pointer rounded bg-black px-[80px] py-[18px] text-center font-nunito text-[18px] leading-[1.3] text-white! no-underline transition-all duration-200"
							style={
								isMobile
									? {
											display: "block",
											padding: "16px",
											fontSize: 16,
											textAlign: "center",
										}
									: undefined
							}
						>
							Try Lymphatic Drainage Risk-Free
						</a>

						<p className="mx-0 mt-[16px] mb-0 flex items-center justify-center gap-[16px] font-nunito text-[16px] leading-[1.3em] text-[#000]">
							<span className="inline-block w-[24px]!">
								<img
									className="w-full"
									src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/60-days_11622780_1_1.png?v=1752388395"
								/>
							</span>
							<span>60 day money-back guarantee</span>
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}
