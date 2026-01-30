import { pressLogos } from "../../data/mock-data";

export default function SlideSection() {
	// Duplicate logos array 8x for seamless infinite scroll on large screens
	const allLogos = [
		...pressLogos,
		...pressLogos,
		...pressLogos,
		...pressLogos,
		...pressLogos,
		...pressLogos,
		...pressLogos,
		...pressLogos,
	];

	return (
		<div>
			{/*section_press_logos_outer*/}
			<div className="relative m-auto">
				{/*press_ress*/}
				<div>
					{/*section_holder*/}
					<div className="relative m-auto max-w-[100vw] bg-[#fff7f8] leading-[1]">
						{/*press_logos_wrapper*/}
						<div className="m-auto grid grid-cols-1 content-center items-center justify-items-center gap-x-[70px] gap-y-[20px] bg-[#f3eee0] px-0 py-[20px] text-center">
							{/*title_wrap*/}
							<h3 className="m-0 text-[24px] tracking-[0px] text-black max-md:text-[18px]">
								As Seen In
							</h3>

							{/*auto_scrolling_logo*/}
							<div className="w-full min-w-[1px] overflow-hidden">
								{/*logos_wrap*/}
								<div className="logos_wrap flex w-fit items-center">
									{allLogos.map((logo, index) => (
										<img
											key={`${logo.id}-${index}`}
											className="mx-[50px] block h-[30px] w-auto max-md:mx-[25px] max-md:h-[20px]"
											src={logo.src}
											alt={logo.alt}
										/>
									))}
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
