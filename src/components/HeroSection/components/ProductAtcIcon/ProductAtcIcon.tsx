import { productAtcIcons } from "../../../../data/mock-data";

export default function ProductAtcIcon() {
	return (
		<div>
			{productAtcIcons.map((icon) => {
				return (
					<div
						key={icon.id}
						className="mx-0 my-[12px] flex items-center gap-[8px]"
					>
						<div className="flex w-[5%] items-center">
							<img src={icon.imageUrl}></img>
						</div>
						<div>
							<p className="m-0 font-nunito text-[16px] leading-[1.3em] text-black">
								{icon.title}
							</p>
						</div>
					</div>
				);
			})}
		</div>
	);
}
