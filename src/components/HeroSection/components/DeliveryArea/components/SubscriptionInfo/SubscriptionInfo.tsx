import type { PricingOption } from "../../../../../../types/index.type";

interface SubscriptionInfoProps {
	selectedOption?: PricingOption;
}

export default function SubscriptionInfo({
	selectedOption,
}: SubscriptionInfoProps) {
	return (
		<div>
			<div className="mt-[16px] flex items-center justify-center gap-[16px]">
				{selectedOption?.subscriptionInfos.map((info, index) => {
					return (
						<div
							key={info.id}
							className="flex items-center justify-center gap-[8px]"
						>
							<div className="border-r border-black pr-4">
								{index === 0 ? (
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="17"
										height="17"
										viewBox="0 0 17 17"
										fill="none"
										className="h-[20px] w-[20px]"
									>
										<path
											fillRule="evenodd"
											clipRule="evenodd"
											d="M14.583 12.1713C14.8698 12.1333 15.2001 12.1658 15.2331 12.5409L15.4195 14.6275C15.4683 15.1837 14.6219 15.2591 14.5729 14.7009L14.4664 13.5087C11.0241 17.4806 4.69181 17.0524 1.8463 12.5832C0.813943 10.9619 0.373055 8.97183 0.729143 6.97041C0.826743 6.41646 1.66639 6.56543 1.56914 7.11708C0.93661 10.7064 3.13963 14.1944 6.67777 15.1423C9.24097 15.8291 11.929 15.0161 13.687 13.1046L12.7599 13.1875C12.2036 13.2364 12.1283 12.39 12.6865 12.3409L14.583 12.1713ZM4.40861 3.48455L3.31261 3.58232C5.07048 1.67103 7.75883 0.858057 10.3219 1.54481C13.86 2.4929 16.063 5.98072 15.4305 9.57006C15.3332 10.1217 16.1729 10.2707 16.2705 9.71672C16.6267 7.71512 16.1857 5.72526 15.1533 4.10392C12.3587 -0.285054 6.18194 -0.791543 2.68932 3.00366L2.59723 1.97219C2.54817 1.41397 1.70177 1.48917 1.75065 2.04561L1.93554 4.11495C1.95314 4.36881 2.16274 4.54428 2.41768 4.51548L4.48203 4.33112C5.03972 4.28206 4.96559 3.43619 4.40861 3.48455Z"
											fill="black"
										></path>
									</svg>
								) : (
									<span className="block h-[20px] w-[20px]">
										<img
											src={info.imageUrl}
											alt="Clock"
											className="h-full w-full object-contain"
										></img>
									</span>
								)}
							</div>

							<div>
								<p className="m-0 font-nunito text-[16px] leading-[1.3em] text-black">
									{info.description}
								</p>
							</div>
						</div>
					);
				})}
			</div>
		</div>
	);
}
