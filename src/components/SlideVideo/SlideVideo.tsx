import { useEffect, useRef, useState } from "react";
import type { Swiper as SwiperType } from "swiper";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useIsMobile } from "../../hooks/use-mobile";
import { cn } from "../../lib/utils";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { testimonialVideos } from "../../data/mock-data";
import VideoCard from "../ui/VideoCard";

export default function SlideVideo() {
	const isMobile = useIsMobile({ breakpoint: 678 });
	const prevButtonRef = useRef<HTMLDivElement>(null);
	const nextButtonRef = useRef<HTMLDivElement>(null);
	const paginationRef = useRef<HTMLUListElement>(null);
	const swiperRef = useRef<SwiperType | null>(null);
	const [swiperReady, setSwiperReady] = useState(false);
	const [activePageIndex, setActivePageIndex] = useState(0);
	const [slidesPerView, setSlidesPerView] = useState(4);

	useEffect(() => {
		if (!swiperReady || !swiperRef.current) return;

		const swiper = swiperRef.current;

		if (prevButtonRef.current && nextButtonRef.current) {
			const navOptions = swiper.params.navigation;
			if (navOptions && typeof navOptions === "object") {
				navOptions.prevEl = prevButtonRef.current;
				navOptions.nextEl = nextButtonRef.current;
				swiper.navigation.init();
				swiper.navigation.update();
			}
		}

		const getCurrentSlidesPerView = () => {
			if (typeof swiper.params.slidesPerView === "number") {
				return swiper.params.slidesPerView;
			}
			if (swiper.slidesPerViewDynamic) {
				return swiper.slidesPerViewDynamic();
			}
			return 4;
		};

		const updateSlidesPerView = () => {
			const currentSlidesPerView = getCurrentSlidesPerView();
			setSlidesPerView(currentSlidesPerView);
		};

		const updateActivePageIndex = () => {
			if (!swiperRef.current) return;

			const currentIndex = swiper.activeIndex;
			const pageIndex = Math.floor(currentIndex);
			setActivePageIndex(pageIndex);
			updateSlidesPerView();
		};

		const updateNavigationState = () => {
			if (!prevButtonRef.current || !nextButtonRef.current) return;

			if (swiper.isBeginning) {
				prevButtonRef.current.setAttribute("aria-disabled", "true");
				prevButtonRef.current.classList.add("disabled");
			} else {
				prevButtonRef.current.setAttribute("aria-disabled", "false");
				prevButtonRef.current.classList.remove("disabled");
			}

			if (swiper.isEnd) {
				nextButtonRef.current.setAttribute("aria-disabled", "true");
				nextButtonRef.current.classList.add("disabled");
			} else {
				nextButtonRef.current.setAttribute("aria-disabled", "false");
				nextButtonRef.current.classList.remove("disabled");
			}
		};

		const initTimeout = setTimeout(() => {
			updateNavigationState();
			updateActivePageIndex();
		}, 100);

		swiper.on("slideChange", updateNavigationState);
		swiper.on("reachBeginning", updateNavigationState);
		swiper.on("reachEnd", updateNavigationState);
		swiper.on("slideChange", updateActivePageIndex);
		swiper.on("resize", updateActivePageIndex);
		swiper.on("breakpoint", updateActivePageIndex);
		swiper.on("afterInit", updateActivePageIndex);
		swiper.on("init", updateActivePageIndex);

		return () => {
			clearTimeout(initTimeout);
			swiper.off("slideChange", updateNavigationState);
			swiper.off("reachBeginning", updateNavigationState);
			swiper.off("reachEnd", updateNavigationState);
			swiper.off("slideChange", updateActivePageIndex);
			swiper.off("resize", updateActivePageIndex);
			swiper.off("breakpoint", updateActivePageIndex);
			swiper.off("afterInit", updateActivePageIndex);
			swiper.off("init", updateActivePageIndex);
		};
	}, [swiperReady]);

	useEffect(() => {
		if (swiperRef.current && swiperReady) {
			setActivePageIndex(Math.floor(swiperRef.current.activeIndex));
		}
	}, [swiperReady]);

	return (
		<div className={isMobile ? "overflow-x-hidden" : ""}>
			{/* product_judge-outer */}
			<div
				className={`${isMobile ? "py-[32px]" : "py-[56px]"} bg-[#f3eee0]`}
			>
				{/* page-width */}
				<div
					className={`mx-auto max-w-[1340px]! ${isMobile ? "px-6!" : "px-20!"}`}
				>
					{/* product_judge-container */}
					<div className="m-auto max-w-[800px]">
						<img
							src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/Trustpilot_review_2.png?v=1752485383"
							className="mx-auto mb-4 block max-w-[300px]"
							alt="Trustpilot Review"
						/>

						<h2 className="my-4 text-center font-lora text-[32px] leading-[1.3em] font-normal">
							See The Stories of Sculptique™ Women Firsthand
						</h2>

						<p className="my-4 text-center font-nunito text-[18px] leading-[1.3em] text-black"></p>
					</div>

					{/* product_carousel-outer */}
					<div className="relative">
						{/* product_ugc-container */}
						<div className="relative">
							{/* Swiper Carousel */}
							<Swiper
								modules={[Navigation, Pagination]}
								spaceBetween={16}
								slidesPerView={4}
								slidesPerGroup={1}
								navigation={{
									nextEl: nextButtonRef.current,
									prevEl: prevButtonRef.current,
								}}
								pagination={false}
								onSwiper={(swiper) => {
									swiperRef.current = swiper;
									// Lấy slidesPerView ban đầu
									const initialSlidesPerView =
										typeof swiper.params.slidesPerView ===
										"number"
											? swiper.params.slidesPerView
											: swiper.slidesPerViewDynamic
												? swiper.slidesPerViewDynamic()
												: 4;
									setSlidesPerView(initialSlidesPerView);
									// Set activePageIndex ngay từ đầu
									setActivePageIndex(
										Math.floor(swiper.activeIndex)
									);
									setTimeout(() => {
										setSwiperReady(true);
									}, 50);
								}}
								breakpoints={{
									0: {
										slidesPerView: 1.2,
										slidesPerGroup: 1,
									},
									678: {
										slidesPerView: 2,
										slidesPerGroup: 1,
									},
									768: {
										slidesPerView: 3,
										slidesPerGroup: 1,
									},
									1024: {
										slidesPerView: 4,
										slidesPerGroup: 1,
									},
								}}
								className="relative m-0 block overflow-hidden! p-0"
							>
								{testimonialVideos.map((video) => (
									<SwiperSlide key={video.id}>
										<VideoCard video={video} />
									</SwiperSlide>
								))}
							</Swiper>
						</div>

						{/* Custom Progress Bar - sử dụng ul và li như web mẫu */}
						{/* Progress Bar & Navigation Container */}
						<div className="mt-6 flex items-center justify-between gap-6 px-1">
							{/* Progress Bar - Left Side */}
							<div className="flex-1">
								{(() => {
									const totalVideos =
										testimonialVideos.length;
									const currentSlidesPerView =
										Math.ceil(slidesPerView);
									const numberOfLi = Math.max(
										1,
										totalVideos - currentSlidesPerView + 1
									);

									// Clamp activePageIndex để không vượt quá range
									const clampedActiveIndex = Math.min(
										Math.max(0, activePageIndex),
										numberOfLi - 1
									);

									return (
										<div className="relative h-[4px] w-full rounded-full bg-[rgba(0,0,0,0.1)]">
											{/* Track background luôn hiển thị full */}

											<ul
												ref={paginationRef}
												className="slick-dots absolute inset-0 flex h-full w-full list-none items-center justify-start gap-0 p-0"
												role="tablist"
											>
												{Array.from(
													{ length: numberOfLi },
													(_, index) => {
														const pageIndex = index;
														const isActive =
															clampedActiveIndex ===
															pageIndex;

														return (
															<li
																key={pageIndex}
																className={cn(
																	"relative h-full flex-1",
																	isActive &&
																		"slick-active"
																)}
																role="presentation"
															>
																<button
																	type="button"
																	role="tab"
																	id={`slick-slide-control-${pageIndex}`}
																	aria-controls={`slick-slide-${pageIndex}`}
																	aria-label={`${pageIndex + 1} of ${numberOfLi}`}
																	tabIndex={
																		isActive
																			? 0
																			: -1
																	}
																	aria-selected={
																		isActive
																	}
																	onClick={() => {
																		if (
																			swiperRef.current
																		) {
																			swiperRef.current.slideTo(
																				pageIndex
																			);
																		}
																	}}
																	className="group relative m-0 flex h-[24px] w-full -translate-y-[10px] cursor-pointer items-center justify-center border-none bg-transparent p-0"
																>
																	{/* Vùng click mở rộng (invisible) */}

																	{/* Active Indicator */}
																	<span
																		className={cn(
																			"block h-[4px] w-full transition-colors duration-300 ease-out",
																			isActive
																				? "bg-[#039869]"
																				: "bg-transparent",
																			// Bo góc cho phần tử đầu và cuối để khớp với track
																			index ===
																				0 &&
																				"rounded-l-full",
																			index ===
																				numberOfLi -
																					1 &&
																				"rounded-r-full"
																		)}
																	/>
																</button>
															</li>
														);
													}
												)}
											</ul>
										</div>
									);
								})()}
							</div>

							{/* Navigation Buttons - Right Side */}
							<div className="flex shrink-0 items-center justify-center gap-[12px]">
								{/* Previous Button */}
								<div
									ref={prevButtonRef}
									className="max-w-[32px] cursor-pointer"
									role="button"
									tabIndex={0}
									aria-label="Previous slide"
								>
									<img
										src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/iconamoon_arrow-up-2-thin_55aa38bb-cb5e-4608-9097-927814968771.png?v=1758716845"
										alt="Prev"
										className="w-full"
									/>
								</div>

								{/* Next Button */}
								<div
									ref={nextButtonRef}
									className="max-w-[32px] cursor-pointer"
									role="button"
									tabIndex={0}
									aria-label="Next slide"
								>
									<img
										className="w-full rotate-180"
										src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/iconamoon_arrow-up-2-thin_55aa38bb-cb5e-4608-9097-927814968771.png?v=1758716845"
										alt="Next"
									/>
								</div>
							</div>
						</div>
					</div>

					{/* button-container */}
					<div className="mt-[32px] text-center">
						<a
							href="https://pay.trysculptique.com/lymphatic/checkout"
							className={`cursor-pointer rounded bg-black text-center font-nunito leading-[1.3] text-white! no-underline transition-all duration-200 hover:opacity-80 ${
								isMobile
									? "block p-[16px] text-[16px]"
									: "inline-block px-[80px] py-[18px] text-[18px]"
							}`}
						>
							Try Lymphatic Drainage Risk-Free
						</a>

						<p className="mt-4 flex items-center justify-center gap-4 font-nunito text-[16px] leading-[1.3em] text-black">
							<span className="w-[24px]!">
								<img
									className="w-full"
									src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/60-days_11622780_1_1.png?v=1752388395"
									alt="60 days guarantee"
								/>
							</span>
							<span>60-Day Money-Back Guarantee</span>
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}
