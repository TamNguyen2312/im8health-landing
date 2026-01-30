import { mainProductReview } from "../../../../data/mock-data";

export default function MainProductReview() {
	const review = mainProductReview;
	return (
		<div className="mt-[24px] rounded-[12px] bg-[#f3eee0] p-[12px]">
			<div className="mb-[8px] flex items-center gap-[16px]">
				<div className="w-[15%]">
					<img
						className="w-full"
						loading="lazy"
						src={review.avatarUrl}
					/>
				</div>
				<div>
					<p className="m-0 flex items-center gap-[8px] font-nunito text-[16px] leading-[1.3em] text-black">
						{review.author}
						<span className="flex max-w-[120px] items-center">
							<img className="w-full " src={review.verifyUrl} />
						</span>
					</p>
					<span className="mt-[6px] block max-w-[100px]">
						<img className="w-full" src={review.ratingUrl} />
					</span>
				</div>
			</div>
			<div>
				<p className="leading-[1.3em mt-0 mb-[8px] font-nunito text-[16px] tracking-[0] text-black">
					<strong className="font-semibold">{review.title}</strong>
				</p>
				<p className="my-0 font-nunito text-[16px] leading-[1.3em] tracking-[0] text-black">
					{review.content}
				</p>
			</div>
		</div>
	);
}
