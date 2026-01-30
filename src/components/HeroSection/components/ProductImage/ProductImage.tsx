import { useEffect, useRef, useState } from "react";
import { Swiper } from "swiper/react";
import { useIsMobile } from "../../../../hooks/use-mobile";
// Import Swiper styles
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import { SwiperSlide } from "swiper/react";
import { carouselImages } from "../../../../data/mock-images";

const IMAGES = {
	saleBadge:
		"https://cdn.shopify.com/s/files/1/0917/5649/5191/files/nysale.png?v=1766822224",
	mainProduct:
		"//trysculptique.com/cdn/shop/files/LymoPDPImagesArtboard1_8e287aa1-576e-42b1-9a87-ce2fcdaded3a.jpg?v=1760103674",
	leavesIcon:
		"https://cdn.shopify.com/s/files/1/0917/5649/5191/files/leaves_1247958_1_cf2e7df4-c113-4c3a-be49-f876ec94d873.png?v=1766822629",
	thumbnails: [
		"//trysculptique.com/cdn/shop/files/LymphDrainageREWAMPEDvisualsArtboard2.jpg?v=1760103684",
		"//trysculptique.com/cdn/shop/files/LymphDrainageREWAMPEDvisualsArtboard3copy.jpg?v=1760103684",
		"//trysculptique.com/cdn/shop/files/LymphDrainageREWAMPEDvisualsArtboard4.jpg?v=1760103685",
		"//trysculptique.com/cdn/shop/files/LymphDrainageREWAMPEDvisualsArtboard5_1.jpg?v=1760103685",
		"//trysculptique.com/cdn/shop/files/LymphDrainageREWAMPEDvisualsArtboard5_2.jpg?v=1760103685",
		"//trysculptique.com/cdn/shop/files/tiredness-min.png?v=1758713216",
		"//trysculptique.com/cdn/shop/files/puffiness-min.png?v=1758713216",
	],
};

const secondMainProductImages = IMAGES.thumbnails.slice(0, 2);
const thirdMainProductImages = IMAGES.thumbnails.slice(2, 5);
const mainProductBottomImages = IMAGES.thumbnails.slice(5);

interface ProductImageProps {
	onOpenNutritionalPopup: () => void;
}

export default function ProductImage({
	onOpenNutritionalPopup,
}: ProductImageProps) {
	const prevButtonRef = useRef<HTMLDivElement>(null);
	const nextButtonRef = useRef<HTMLDivElement>(null);
	const swiperRef = useRef<SwiperType | null>(null);
	const thumbnailSwiperRef = useRef<SwiperType | null>(null);
	const isSyncingRef = useRef(false);
	const [swiperReady, setSwiperReady] = useState(false);
	const [activePageIndex, setActivePageIndex] = useState(0);
	const isMobile = useIsMobile({ breakpoint: 678 });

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

		const updateActivePageIndex = () => {
			if (!swiperRef.current) return;
			setActivePageIndex(swiper.realIndex);
		};

		const initTimeout = setTimeout(() => {
			updateActivePageIndex();
		}, 100);

		swiper.on("slideChange", updateActivePageIndex);

		return () => {
			clearTimeout(initTimeout);
			swiper.off("slideChange", updateActivePageIndex);
		};
	}, [swiperReady]);

	useEffect(() => {
		if (swiperRef.current && swiperReady) {
			setActivePageIndex(swiperRef.current.realIndex);
		}
	}, [swiperReady]);

	if (isMobile) {
		return (
			<div className="w-full">
				{/* Main Image Swiper with overlay navigation */}
				<div className="relative">
					{/* Prev Navigation Button */}
					<div
						ref={prevButtonRef}
						className="absolute top-1/2 left-[24px] z-10 flex h-[32px] w-[32px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-[8px] shadow-lg transition-all"
					>
						<img
							className="aspect-square w-full overflow-hidden rounded-[8px] object-cover text-transparent"
							src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/iconamoon_arrow-up-2-thin_1.png?v=1752126281"
						/>
					</div>

					<Swiper
						modules={[Navigation, Pagination]}
						spaceBetween={0}
						slidesPerView={1}
						slidesPerGroup={1}
						loop={true}
						touchRatio={0.5}
						resistance={true}
						resistanceRatio={0.5}
						navigation={{
							nextEl: nextButtonRef.current,
							prevEl: prevButtonRef.current,
						}}
						onSwiper={(swiper) => {
							swiperRef.current = swiper;
							setTimeout(() => {
								setSwiperReady(true);
							}, 50);
						}}
						onSlideChange={(swiper) => {
							const newIndex = swiper.realIndex;
							setActivePageIndex(newIndex);
							// Sync thumbnail swiper khi main swiper thay đổi (chỉ khi không đang sync)
							if (
								thumbnailSwiperRef.current &&
								!isSyncingRef.current
							) {
								isSyncingRef.current = true;
								thumbnailSwiperRef.current.slideToLoop(
									newIndex
								);
								setTimeout(() => {
									isSyncingRef.current = false;
								}, 100);
							}
						}}
						className="relative w-full overflow-hidden rounded-lg"
					>
						{carouselImages.map((image, index) => (
							<SwiperSlide key={image.id}>
								<div className="relative w-full">
									{/* Main Product Image */}
									<img
										loading={index === 0 ? "eager" : "lazy"}
										src={image.imageUrl}
										alt={`Product ${index + 1}`}
										className="aspect-square h-full w-full overflow-hidden rounded-[8px] object-cover"
									/>

									{image.id === "main-image" && (
										<>
											<div
												onClick={onOpenNutritionalPopup}
												className="absolute bottom-[32px] left-1/2 z-10 flex max-w-[290px] -translate-x-1/2 cursor-pointer items-center justify-center gap-3 rounded-[24px] border border-black bg-[#ffffffd9] px-[24px] py-[8px] text-[14px] leading-[1.2em] shadow-md"
											>
												<span className="flex h-6 w-6 shrink-0 items-center">
													<img
														src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/leaves_1247958_1.png?v=1752126615"
														className="aspect-square h-full w-full object-cover"
														alt="Leaves icon"
													/>
												</span>
												<span className="text-[14px] whitespace-nowrap">
													Nutritional Information
												</span>
											</div>

											{/* Sale Badge - positioned at top right */}
											<img
												className="absolute top-3 right-3 z-10 aspect-square w-[80px] overflow-hidden rounded-[8px] object-cover"
												src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/nysale.png?v=1766822224"
												alt="Sale Badge"
											/>
										</>
									)}
								</div>
							</SwiperSlide>
						))}
					</Swiper>

					{/* Next Navigation Button */}
					<div
						ref={nextButtonRef}
						className="absolute top-1/2 right-[24px] z-10 flex h-[32px] w-[32px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full shadow-lg transition-all"
					>
						<img
							className="aspect-square w-full overflow-hidden rounded-[8px] object-cover"
							src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/iconamoon_arrow-up-2-thin.png?v=1752126281"
						/>
					</div>
				</div>

				{/* Thumbnail Swiper - Loop slider, synced with main */}
				<div className="mt-3 px-0">
					<Swiper
						modules={[Navigation]}
						spaceBetween={8}
						slidesPerView={4}
						slidesPerGroup={1}
						loop={true}
						allowTouchMove={true}
						onSwiper={(swiper) => {
							thumbnailSwiperRef.current = swiper;
						}}
						onSlideChange={(swiper) => {
							if (swiperRef.current && !isSyncingRef.current) {
								isSyncingRef.current = true;
								swiperRef.current.slideToLoop(swiper.realIndex);
								setTimeout(() => {
									isSyncingRef.current = false;
								}, 100);
							}
						}}
						className="thumbnail-swiper"
					>
						{carouselImages.map((image, index) => (
							<SwiperSlide key={image.id}>
								<div
									onClick={() => {
										isSyncingRef.current = true;

										if (swiperRef.current) {
											swiperRef.current.slideToLoop(
												index
											);
										}

										if (thumbnailSwiperRef.current) {
											const thumbSwiper =
												thumbnailSwiperRef.current;
											const visibleStartIndex =
												thumbSwiper.realIndex;
											const visibleEndIndex =
												(visibleStartIndex + 3) %
												IMAGES.thumbnails.length;

											if (index === visibleEndIndex) {
												thumbSwiper.slideNext();
											}

											if (index === visibleStartIndex) {
												thumbSwiper.slidePrev();
											}
										}

										setActivePageIndex(index);

										setTimeout(() => {
											isSyncingRef.current = false;
										}, 300);
									}}
									className={`aspect-square cursor-pointer overflow-hidden rounded-lg border-2 border-emerald-500 opacity-100 transition-all`}
								>
									<img
										loading="lazy"
										src={image.imageUrl}
										alt={`Thumbnail ${index + 1}`}
										className="h-full w-full object-cover"
									/>
								</div>
							</SwiperSlide>
						))}
					</Swiper>
				</div>
			</div>
		);
	} else {
		return (
			<>
				{/* Main Product Image Container */}
				<div className="relative flex justify-center">
					<div className="absolute top-4 right-4 z-10 block w-full max-w-[120px]">
						<img src={IMAGES.saleBadge} alt="Sale badge" />
					</div>

					{/* Main Image */}
					<img
						className="aspect-square w-full rounded-lg object-cover"
						loading="eager"
						src={IMAGES.mainProduct}
						alt="Sculptique Lymphatic Drainage Capsules"
					/>

					{/* Nutritional Information Button */}
					<div
						onClick={onOpenNutritionalPopup}
						className="absolute bottom-8 z-2 flex cursor-pointer items-center justify-center gap-2 rounded-3xl border-[0.8px] border-solid border-black bg-[#ffffffd9] px-6 py-2 text-sm leading-[1.2]"
					>
						<span className="flex h-6 w-6 shrink-0 items-center">
							<img
								src={IMAGES.leavesIcon}
								alt="Leaves icon"
								className="aspect-square w-full overflow-hidden rounded-lg object-cover"
							/>
						</span>

						<span className="flex items-center text-sm whitespace-nowrap text-[#000000BF]">
							Nutritional Information
						</span>
					</div>
				</div>

				<div className="my-4 grid grid-cols-1 gap-4 md:grid-cols-2">
					{Array.from(
						{ length: secondMainProductImages.length },
						(_, index) => (
							<div key={index + 1} className="block">
								<img
									loading="eager"
									src={secondMainProductImages[index]}
									alt={`Thumbnail ${index + 1}`}
									className="aspect-square w-full overflow-hidden rounded-lg object-cover"
								/>
							</div>
						)
					)}
				</div>

				<div className="my-4 grid grid-cols-1 gap-4 md:grid-cols-3">
					{Array.from(
						{ length: thirdMainProductImages.length },
						(_, index) => (
							<div key={index + 1} className="block">
								<img
									loading="eager"
									src={thirdMainProductImages[index]}
									alt={`Thumbnail ${index + 1}`}
									className="aspect-square w-full overflow-hidden rounded-lg object-cover"
								/>
							</div>
						)
					)}
				</div>

				<div className="my-4 hidden md:grid md:grid-cols-2 md:gap-4">
					{Array.from(
						{ length: mainProductBottomImages.length },
						(_, index) => (
							<div key={index + 1} className="block">
								<img
									loading="lazy"
									src={mainProductBottomImages[index]}
									alt={`Thumbnail ${index + 1}`}
									className="aspect-auto w-full overflow-hidden rounded-lg object-cover"
								/>
							</div>
						)
					)}
				</div>
			</>
		);
	}
}
