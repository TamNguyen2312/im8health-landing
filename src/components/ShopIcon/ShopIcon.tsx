import { shopIcons } from "../../data/mock-data";
import { useIsMobile } from "../../hooks/use-mobile";

export default function ShopIcon() {
	const isMobile = useIsMobile({ breakpoint: 678 });
	return (
		<div>
			{/*pink*/}
			<div
				className={`bg-[#f3eee0] ${isMobile ? "py-[56px]" : "py-[32px]"}`}
			>
				{/*page-width*/}
				<div
					className={`mx-auto !max-w-[1340px] ${isMobile ? "px-6" : "px-20"}`}
				>
					{/*product_icons-grid*/}
					<div
						className={`gap-[24px] ${isMobile ? "grid grid-cols-2" : "flex"}`}
					>
						{shopIcons.map((icon) => (
							<div key={icon.id} className="w-full text-center">
								<img
									className="mx-auto mt-auto mb-4 block h-[40px] w-auto max-w-[40px]"
									src={icon.imageUrl}
								/>
								<p className="my-2 font-nunito text-base leading-[1.3] font-semibold text-black">
									{icon.title}
								</p>
								<p className="m-0 font-nunito text-[16px] leading-[1.3] text-black">
									{icon.content}
								</p>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}
