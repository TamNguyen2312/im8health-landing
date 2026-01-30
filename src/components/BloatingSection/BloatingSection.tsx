import { productBloatings } from "../../data/mock-data";
import { useIsMobile } from "../../hooks/use-mobile";

export default function BloatingSection() {
	const isMobile = useIsMobile({ breakpoint: 678 });

	return (
		<div className={isMobile ? "overflow-x-hidden" : ""}>
			{/*product_judge-outer.outer_why-bloating*/}
			<div
				className={isMobile ? "px-0 py-[32px]" : "px-0 py-[56px] pb-0"}
			>
				{/*page-width*/}
				<div
					className={`mx-auto max-w-[1340px]! ${isMobile ? "px-6!" : "px-20!"}`}
				>
					{/*product_judge-container*/}
					<div className="mx-auto max-w-[800px]">
						<h2 className="mx-[10px] my-0 text-center font-lora text-[32px] leading-[1.3em] font-normal min-[750px]:text-[2.4rem]">
							Why Your{" "}
							<span className="text-[#039869]">
								Bloating, Brain Fog &amp; Swollen Legs
							</span>{" "}
							Are Actually Connected
						</h2>
						<p className="mx-4 my-0 text-center font-nunito text-[18px] leading-[1.3em] text-black">
							If you're experiencing more than one of these
							symptoms, your body is trying to tell you something:
						</p>
					</div>

					{/*product_why-bloating-grid*/}
					<div
						className={` ${isMobile ? "mt-[40px] mb-[24px] grid gap-[8px]!" : "mt-[40px] flex gap-[16px]"}`}
						style={isMobile ? { overflowX: "auto" } : undefined}
					>
						{productBloatings.map((item) => {
							return (
								<div
									key={item.id}
									className={
										isMobile
											? "flex w-full overflow-hidden rounded-[6px]"
											: "flex-1 overflow-hidden rounded-[6px]"
									}
								>
									<div
										className={`overflow-hidden ${isMobile ? "w-full" : ""}`}
										style={
											isMobile
												? { width: "100%" }
												: undefined
										}
									>
										<img
											className="w-full"
											src={item.imageUrl}
											alt={`product-bloating-${item.id}`}
										/>
									</div>

									<div
										className={
											isMobile
												? "flex min-h-[150px] w-full items-center justify-center bg-[#f7f7f7] p-0 text-center"
												: "min-h-[150px] bg-[#f7f7f7] p-[16px] text-center"
										}
									>
										<div
											style={
												isMobile
													? {
															padding: "16px",
															textAlign: "center",
															background:
																"#f7f7f7",
														}
													: undefined
											}
										>
											<p className="m-0 font-nunito text-[16px] leading-[1.3em] text-black">
												{item.content}
											</p>
										</div>
									</div>
								</div>
							);
						})}
					</div>

					{/*product_why-note-image*/}
					<div
						className="mx-auto w-full max-w-[920px]"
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
								loading="lazy"
								className="block w-full max-w-[420px]"
								src="https://trysculptique.com/cdn/shop/files/Frame_1000003583.png?v=1760690769"
								alt="Mobile note"
							/>
						) : (
							<img
								loading="lazy"
								className="block w-full"
								src="https://trysculptique.com/cdn/shop/files/Group_7207.png?v=1760690771"
								alt="Desktop note"
							/>
						)}
					</div>

					{/*product_arrow-image*/}
					<img
						loading="lazy"
						className="mx-auto my-6 block w-full max-w-12"
						src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/Frame_1000003589.png?v=1760690549"
						style={
							isMobile
								? {
										width: "100%",
										maxWidth: 34,
										margin: "16px auto",
									}
								: undefined
						}
					/>

					{/*product_judge-container*/}
					<div className="m-auto max-w-[800px]">
						<h2
							className="mx-0 my-[16px] text-center font-lora text-[32px]! leading-[1.3em] font-normal min-[750px]:text-[2.4rem]"
							style={isMobile ? { fontSize: 24 } : undefined}
						>
							The Connection{" "}
							<span className="text-[#039869]">
								You've Been Missing
							</span>
						</h2>
					</div>

					{/*product_why-note-image*/}
					<div
						className="mx-auto w-full max-w-[920px]"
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
								loading="lazy"
								className="block w-full"
								src="https://trysculptique.com/cdn/shop/files/Frame_1000003590_1.png?v=1760690770"
								alt="Mobile note"
							/>
						) : (
							<img
								loading="lazy"
								className="block w-full"
								src="https://trysculptique.com/cdn/shop/files/Frame_1000003590.png?v=1760690771"
								alt="Desktop note"
							/>
						)}
					</div>

					{/*product_arrow-image*/}
					<img
						loading="lazy"
						className="mx-auto my-6 block w-full max-w-12"
						src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/Frame_1000003589.png?v=1760690549"
						style={
							isMobile
								? {
										width: "100%",
										maxWidth: 34,
										margin: "16px auto",
									}
								: undefined
						}
					/>
				</div>
			</div>
		</div>
	);
}
