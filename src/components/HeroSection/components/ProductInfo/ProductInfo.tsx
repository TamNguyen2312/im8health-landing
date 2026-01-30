import { useState } from "react";

const benefitItems = [
	{
		id: 1,
		icon: "https://trysculptique.com/cdn/shop/files/population_12285628_1_e864791e-7a6d-4f08-9aea-3aeffba37cc7.png?v=1758713413",
		text: "Join over 93 Thousand who say - it WORKS!",
	},
	{
		id: 2,
		icon: "https://trysculptique.com/cdn/shop/files/blood_13858030_1.png?v=1752064910",
		text: "Restores your body’s natural 24-hour lymphatic cycle",
	},
	{
		id: 3,
		icon: "https://trysculptique.com/cdn/shop/files/thigh_1431039_1_a75a1917-7cc8-40dc-923b-d09cece1d6e9.png?v=1758713413",
		text: "Helps reduce fluid retention and the appearance of puffiness and bloating",
	},
	{
		id: 4,
		icon: "https://trysculptique.com/cdn/shop/files/smile_3318262_1_1da99ae9-5c63-4339-af75-d35f89cd1cbc.png?v=1758713414ts",
		text: "Helps fall asleep faster, stay asleep longer and wake up energized",
	},
	{
		id: 5,
		icon: "https://trysculptique.com/cdn/shop/files/blood_13858030_2_78da9178-9f3f-491e-a5f8-b4d69dd5b9cd.png?v=1758713414",
		text: "Eliminates joint stiffness, pain, morning creakiness and feel more grounded",
	},
	{
		id: 6,
		icon: "https://trysculptique.com/cdn/shop/files/ecology_18588873_1_dad420da-2490-4e30-828a-28b366974307.png?v=1758713413",
		text: "Boosts energy, mental clarity and emotional balance",
	},
];

const doctorImages = [
	{
		id: 1,
		src: "https://assets.app.thefrontrowhealth.com/jijjnma3wz2ktevmvpuoewdnubm0",
		alt: "Dr. Kimberly Rogers, MD",
	},
	{
		id: 2,
		src: "https://assets.app.thefrontrowhealth.com/yulyi33mil8glzv4b7fhzs5ipnz2",
		alt: "Deerbrook Family Clinic",
	},
	{
		id: 3,
		src: "https://assets.app.thefrontrowhealth.com/pa8nliuewz7t7g0dmxjawwf0kr5a",
		alt: "Dr. Green",
	},
];

export default function ProductInfo() {
	const [isOpen, setIsOpen] = useState<boolean>(true);
	const [isClosing, setIsClosing] = useState<boolean>(false);

	const handleClose = () => {
		setIsClosing(true);
		setTimeout(() => {
			setIsOpen(false);
		}, 300);
	};

	return (
		<>
			{/* Trustpilot Rating */}
			<div className="mb-[16px] flex items-center gap-[16px]">
				<div className="block w-[100px]">
					<img
						src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/Frame_229.png?v=1752064359"
						alt="Star"
						className="w-full overflow-clip [overflow-clip-margin:content-box]"
					/>
				</div>

				<div className="text-[16px] text-[#000000]">
					<p className="m-0 font-nunito text-[16px] leading-[1.3] text-[#000]">
						4.8/5 Excellent | Based on 2381 Reviews
					</p>
				</div>
			</div>

			{/* Title */}
			<h1 className="mx-0 my-[16px] font-lora text-[28px] leading-[1.4em] font-normal text-foreground">
				New Maximum Potency Formula - Lymphatic Drainage Capsules by
				Sculptique™
			</h1>

			{/* Main product feature */}
			<div>
				{benefitItems.map((item) => (
					<div
						key={item.id}
						className="mx-0 my-[16px] flex items-center gap-[12px]"
					>
						<div className="flex w-[10%] shrink-0 items-center">
							<img
								loading="lazy"
								src={item.icon}
								alt="Population icon"
								className="w-full overflow-clip [overflow-clip-margin:content-box]"
							/>
						</div>
						<div className="w-full">
							<p className="m-0 font-[Nunito] text-[16px] leading-[1.3em] text-[#000]">
								{item.text}
							</p>
						</div>
					</div>
				))}
			</div>

			{/* Clinician's Choice - Frontrow Sticker */}
			{isOpen && (
				<div
					className={`relative my-4 flex w-fit origin-left items-start gap-3 border-none bg-white px-3 py-2 transition-all duration-300 ease-in-out ${
						isClosing
							? "scale-x-0 opacity-0"
							: "scale-x-100 opacity-100"
					}`}
				>
					{/* Badge */}
					<div className="flex shrink-0 flex-row items-center justify-center gap-1 px-1.5 py-0.5">
						<span className="visible h-auto w-auto overflow-hidden font-sans opacity-100 transition-opacity duration-300 ease-out [overflow-clip-margin:content-box]">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="17"
								height="35"
								viewBox="0 0 17 35"
								fill="none"
							>
								<path
									d="M2.60396 10.0782C2.63019 12.7275 5.0681 14.8472 5.0681 14.8472C5.0681 14.8472 7.46457 12.6717 7.43993 10.0222C7.41325 7.3697 4.97398 5.25178 4.97398 5.25178C4.97398 5.25178 2.57932 7.42863 2.60396 10.0782ZM1.34556 19.1722C2.78927 21.3977 5.99278 21.9007 5.99278 21.9007C5.99278 21.9007 6.85625 18.7951 5.41254 16.5696C3.96883 14.3441 0.763495 13.8397 0.763495 13.8397C0.763495 13.8397 -0.0997442 16.9469 1.34556 19.1722ZM3.82901 27.3622C6.16621 28.6381 9.23028 27.5709 9.23028 27.5709C9.23028 27.5709 8.50337 24.4335 6.16618 23.1576C3.82898 21.8817 0.764911 22.9489 0.764911 22.9489C0.764911 22.9489 1.49182 26.0862 3.82901 27.3622ZM10.5368 33.3638C13.0903 34.1327 15.868 32.4611 15.868 32.4611C15.868 32.4611 14.504 29.5425 11.9502 28.772C9.39665 28.0031 6.62082 29.6761 6.62082 29.6761C6.62082 29.6761 7.98323 32.5949 10.5368 33.3638ZM9.02056 3.29033C7.3448 5.35644 7.8659 8.53241 7.8659 8.53241C7.8659 8.53241 11.1079 8.36114 12.7836 6.29503C14.4594 4.22891 13.9381 1.05136 13.9381 1.05136C13.9381 1.05136 10.6963 1.22421 9.02056 3.29033Z"
									fill="#212121"
								></path>
							</svg>
						</span>

						<span className="visible m-0 text-center font-serif text-[16px] leading-[21px] font-medium tracking-[0.2px] text-[#212121] not-italic opacity-100 transition-opacity duration-300 ease-out">
							<p>
								Clinicians' <br />
								Choice
							</p>
						</span>

						<span className="visible h-auto w-auto overflow-hidden font-sans opacity-100 transition-opacity duration-300 ease-out [overflow-clip-margin:content-box]">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="17"
								height="35"
								viewBox="0 0 17 35"
								fill="none"
								className="-scale-x-100"
							>
								<path
									d="M2.60396 10.0782C2.63019 12.7275 5.0681 14.8472 5.0681 14.8472C5.0681 14.8472 7.46457 12.6717 7.43993 10.0222C7.41325 7.3697 4.97398 5.25178 4.97398 5.25178C4.97398 5.25178 2.57932 7.42863 2.60396 10.0782ZM1.34556 19.1722C2.78927 21.3977 5.99278 21.9007 5.99278 21.9007C5.99278 21.9007 6.85625 18.7951 5.41254 16.5696C3.96883 14.3441 0.763495 13.8397 0.763495 13.8397C0.763495 13.8397 -0.0997442 16.9469 1.34556 19.1722ZM3.82901 27.3622C6.16621 28.6381 9.23028 27.5709 9.23028 27.5709C9.23028 27.5709 8.50337 24.4335 6.16618 23.1576C3.82898 21.8817 0.764911 22.9489 0.764911 22.9489C0.764911 22.9489 1.49182 26.0862 3.82901 27.3622ZM10.5368 33.3638C13.0903 34.1327 15.868 32.4611 15.868 32.4611C15.868 32.4611 14.504 29.5425 11.9502 28.772C9.39665 28.0031 6.62082 29.6761 6.62082 29.6761C6.62082 29.6761 7.98323 32.5949 10.5368 33.3638ZM9.02056 3.29033C7.3448 5.35644 7.8659 8.53241 7.8659 8.53241C7.8659 8.53241 11.1079 8.36114 12.7836 6.29503C14.4594 4.22891 13.9381 1.05136 13.9381 1.05136C13.9381 1.05136 10.6963 1.22421 9.02056 3.29033Z"
									fill="#212121"
								></path>
							</svg>
						</span>
					</div>

					{/* Info */}
					<div className="flex flex-col gap-0.5 pr-4">
						<p className="m-0 text-[12px] leading-[1.5] text-[#666]">
							<span className="font-bold text-[#1a1a1a]">
								336 clinicians
							</span>{" "}
							share this on{" "}
							<span className="italic">FrontrowMD</span>
							<br />
							without compensation.{" "}
							<button
								type="button"
								className="cursor-pointer border-none bg-transparent p-0"
							>
								<p className="m-0 font-sans text-[13px] leading-[18px] font-normal text-[#212121] underline decoration-[1px] underline-offset-4 hover:no-underline">
									Learn more
								</p>
							</button>
						</p>
						<div className="flex items-center gap-1.5 text-[12px]">
							{/* TODO: Replace with 3 avatar images */}
							<div className="flex -space-x-1">
								{doctorImages.map((doctor) => (
									<span
										key={doctor.id}
										className="h-5 w-5 overflow-hidden rounded-full border border-white bg-gray-300"
									>
										<img
											src={doctor.src}
											alt={doctor.alt}
											className="h-full w-full object-cover"
										/>
									</span>
								))}
							</div>
							<button
								type="button"
								className="flex cursor-pointer items-center gap-[6px] border-none bg-transparent p-0"
							>
								<span className="m-0 font-sans text-[13px] leading-[18px] font-semibold text-[#212121] decoration-[#212121] hover:underline">
									<p>Read their reviews</p>
								</span>
							</button>
						</div>
					</div>

					{/* Close button */}
					<button
						className="absolute top-0 right-0 z-[3] mt-[5px] flex cursor-pointer flex-col items-center justify-center self-start justify-self-start rounded-[6px] border-none bg-gray-700 p-[6px] font-sans"
						aria-label="Close"
						onClick={handleClose}
					>
						<span className="font-sans text-[14px] leading-none">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="6"
								height="6"
								viewBox="0 0 6 6"
								fill="#E0E0E0"
							>
								<path
									d="M1 5.5L0.5 5L2.5 3L0.5 1L1 0.5L3 2.5L5 0.5L5.5 1L3.5 3L5.5 5L5 5.5L3 3.5L1 5.5Z"
									fill="#212121"
								></path>
							</svg>
						</span>
					</button>
				</div>
			)}
		</>
	);
}
