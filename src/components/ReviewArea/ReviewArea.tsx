import React, { useMemo, useRef, useState } from "react";
import { mockReviews } from "../../data/mock-reviews";
import { useIsMinWidth, useIsMobile } from "../../hooks/use-mobile";
import ReviewHistogram from "../ui/ReviewHistogram";
import StarIcon from "../ui/StarIcon";

const histogramData = [
	{ rating: 5, count: 84 },
	{ rating: 4, count: 17 },
	{ rating: 3, count: 8 },
	{ rating: 2, count: 1 },
	{ rating: 1, count: 0 },
];

const PAGE_SIZE = 5;

const reviewsArray = Object.values(mockReviews).map((review) => ({
	id: review.id,
	rating: review.rating,
	date: review.date,
	author: review.name,
	isVerified: review.isVerified,
	body: review.content,
}));

const totalReviews = reviewsArray.length;

const nameFormatOptions = [
	{ value: "", label: "John Smith" },
	{ value: "last_initial", label: "John S." },
	{ value: "first_name_only", label: "John" },
	{ value: "all_initials", label: "J.S." },
	{ value: "anonymous", label: "Anonymous" },
];

export default function ReviewArea() {
	const [isFormOpen, setIsFormOpen] = useState(false);
	const [rating, setRating] = useState(0);
	const [hoverRating, setHoverRating] = useState(0);
	const [reviewContent, setReviewContent] = useState("");
	const [displayName, setDisplayName] = useState("");
	const [displayNameFormat, setDisplayNameFormat] = useState("");
	const [email, setEmail] = useState("");
	const [sortBy, setSortBy] = useState("most-recent");
	const [currentPage, setCurrentPage] = useState(1);

	// Image upload state
	interface UploadedImage {
		id: string;
		file: File;
		previewUrl: string;
		progress: number;
		isUploading: boolean;
	}
	const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
	const fileInputRef = useRef<HTMLInputElement>(null);

	// Handle file selection
	const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
		const files = e.target.files;
		if (!files) return;

		Array.from(files).forEach((file) => {
			const id = `${Date.now()}-${Math.random()}`;
			const previewUrl = URL.createObjectURL(file);

			// Add image with 0% progress
			const newImage: UploadedImage = {
				id,
				file,
				previewUrl,
				progress: 0,
				isUploading: true,
			};
			setUploadedImages((prev) => [...prev, newImage]);

			// Simulate upload progress
			let progress = 0;
			const interval = setInterval(() => {
				progress += Math.random() * 20 + 5;
				if (progress >= 100) {
					progress = 100;
					clearInterval(interval);
					setUploadedImages((prev) =>
						prev.map((img) =>
							img.id === id
								? { ...img, progress: 100, isUploading: false }
								: img
						)
					);
				} else {
					setUploadedImages((prev) =>
						prev.map((img) =>
							img.id === id ? { ...img, progress } : img
						)
					);
				}
			}, 150);
		});

		// Reset input
		if (fileInputRef.current) fileInputRef.current.value = "";
	};

	// Remove uploaded image
	const handleRemoveImage = (id: string) => {
		setUploadedImages((prev) => {
			const img = prev.find((i) => i.id === id);
			if (img) URL.revokeObjectURL(img.previewUrl);
			return prev.filter((i) => i.id !== id);
		});
	};

	// Local reviews state (starts with data from mockReviews)
	const [localReviews, setLocalReviews] = useState(reviewsArray);
	const [emailError, setEmailError] = useState("");

	// Email validation
	const validateEmail = (email: string): boolean => {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return emailRegex.test(email);
	};

	// Format current date as MM/DD/YYYY
	const formatCurrentDate = (): string => {
		const now = new Date();
		const month = String(now.getMonth() + 1).padStart(2, "0");
		const day = String(now.getDate()).padStart(2, "0");
		const year = now.getFullYear();
		return `${month}/${day}/${year}`;
	};

	// Handle form submit
	const handleSubmitReview = () => {
		// Validate email
		if (!email.trim()) {
			setEmailError("Email is required");
			return;
		}
		if (!validateEmail(email)) {
			setEmailError("Please enter a valid email address");
			return;
		}
		setEmailError("");

		// Validate rating
		if (rating === 0) {
			alert("Please select a rating");
			return;
		}

		// Create new review
		const newReview = {
			id: `user-review-${Date.now()}`,
			rating,
			date: formatCurrentDate(),
			author: displayName.trim() || "Anonymous",
			isVerified: true,
			body: reviewContent.trim() || "Great product!",
		};

		// Add to beginning of local reviews
		setLocalReviews((prev) => [newReview, ...prev]);

		// Reset form
		setRating(0);
		setReviewContent("");
		setDisplayName("");
		setDisplayNameFormat("");
		setEmail("");
		setUploadedImages([]);
		setIsFormOpen(false);

		// Reset to page 1 and sort by most recent
		setSortBy("most-recent");
		setCurrentPage(1);
	};

	const { sortedReviews, totalFilteredPages } = useMemo(() => {
		const sorted = [...localReviews];

		switch (sortBy) {
			case "most-recent":
				sorted.sort((a, b) => {
					const dateA = new Date(a.date);
					const dateB = new Date(b.date);
					return dateB.getTime() - dateA.getTime();
				});
				break;
			case "highest-rating":
				sorted.sort((a, b) => b.rating - a.rating);
				break;
			case "lowest-rating":
				sorted.sort((a, b) => a.rating - b.rating);
				break;
			case "most-helpful":
				break;
			default:
				break;
		}

		return {
			sortedReviews: sorted,
			totalFilteredPages: Math.ceil(sorted.length / PAGE_SIZE),
		};
	}, [sortBy, localReviews]);

	const paginatedReviews = useMemo(() => {
		const start = (currentPage - 1) * PAGE_SIZE;
		const end = start + PAGE_SIZE;
		return sortedReviews.slice(start, end);
	}, [currentPage, sortedReviews]);

	const totalPages = totalFilteredPages;

	const handleSortChange = (newSort: string) => {
		setSortBy(newSort);
		setCurrentPage(1);
	};

	const getPageNumbers = (): number[] => {
		const pages: number[] = [];

		if (currentPage === 1) {
			for (let i = 1; i <= Math.min(3, totalPages); i++) pages.push(i);
		} else if (currentPage === 2) {
			for (let i = 1; i <= Math.min(4, totalPages); i++) pages.push(i);
		} else if (currentPage >= totalPages - 1) {
			for (let i = Math.max(1, totalPages - 2); i <= totalPages; i++)
				pages.push(i);
		} else {
			const start = Math.max(1, currentPage - 2);
			const end = Math.min(totalPages, currentPage + 2);
			for (let i = start; i <= end; i++) pages.push(i);
		}

		return pages;
	};

	const handleClickOpenForm = () => {
		setIsFormOpen(!isFormOpen);
	};

	const isMobile = useIsMobile({ breakpoint: 678 });
	const isMin992 = useIsMinWidth({ breakpoint: 992 });

	return (
		<div className={isMobile ? "overflow-x-hidden" : ""}>
			{/* product_judge-outer */}
			<div className={`${isMobile ? "py-[32px]" : "py-[56px]"} `}>
				{/* page-width */}
				<div
					className={`mx-auto max-w-[1340px]! ${isMobile ? "px-6!" : "px-20!"}`}
				>
					{/* product_judge-container */}
					<div className="m-auto max-w-[800px]">
						<img
							src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/Trustpilot_Score.png?v=1752349211"
							className="m-auto block max-w-[200px]"
						/>

						<h2 className="my-4 text-center font-['Lora'] text-[32px] leading-[1.3] font-normal">
							Real Women, Real Results: 93,000+ Transformations
						</h2>

						<p className="my-4 text-center font-['Nunito'] text-[18px] leading-[1.3] text-black">
							All reviews verified from actual paying customers
						</p>
					</div>

					{/* judgeme_product_reviews */}
					<div>
						{/* jdgm-rev-widg */}
						<div className="m-0 border-none px-[16px] py-[24px]">
							{/* jdgm-rev-widg__header */}
							<div className="m-0 text-center leading-[1.4]">
								{/* title */}
								<h2
									className={`mt-0 font-lora text-[24px] leading-[1.4] font-normal wrap-break-word text-black ${isMin992 ? "mb-6" : "mb-3"}`}
								>
									Customer Reviews
								</h2>

								{/* jdgm-row-stars */}
								<div
									className={
										isMin992
											? "flex items-stretch justify-center pb-[24px]"
											: ""
									}
								>
									{/* jdgm-rev-widg__summary */}
									<div
										className={`${isMin992 ? "mb-0 flex w-[30%] flex-col items-center justify-center" : "mb-6 flex flex-col items-center"}`}
									>
										{/* summary inner */}
										<div
											className={
												isMin992
													? "inline-block text-left"
													: ""
											}
										>
											{/* stars */}
											<div
												aria-label="Average rating is 4.67 stars"
												role="img"
												className="m-0 leading-[1.4]"
											>
												{" "}
												<StarIcon
													className="text-[16px]"
													type="full"
												/>
												<StarIcon
													className="text-[16px]"
													type="full"
												/>
												<StarIcon
													className="text-[16px]"
													type="full"
												/>
												<StarIcon
													className="text-[16px]"
													type="full"
												/>
												<StarIcon
													className="text-[16px]"
													type="half"
												/>{" "}
												<span className="text-left text-[17px]">
													4.67 out of 5
												</span>
											</div>

											{/* text */}
											<div
												className={`flex items-center gap-[8px] text-[16px] tracking-[0.06] ${isMin992 ? "justify-start" : "justify-center"}`}
											>
												Based on 110 reviews
												<img
													className="h-[17px] w-[17px]"
													src="https://judgeme-public-images.imgix.net/judgeme/logos/verified-checkmark.svg"
													alt="Verified Checkmark"
												/>
											</div>
										</div>
									</div>

									{/* jdgm-histogram */}
									<div
										className={`m-0 p-0 text-[80%] ${isMin992 ? "mb-0 flex w-[40%] flex-col items-center border-l border-[rgba(16,132,116,0.1)]" : "mb-6 flex flex-col items-center"}`}
									>
										{histogramData.map((row) => (
											<div
												key={row.rating}
												className="mb-[10px] flex h-[14px] cursor-pointer items-center gap-2"
											>
												{/* Stars */}
												<div className="flex w-[90px] gap-px">
													{[...Array(5)].map(
														(_, i) => (
															<StarIcon
																key={i}
																type={
																	i <
																	row.rating
																		? "full"
																		: "empty"
																}
																className="h-[14px] w-[14px]"
															/>
														)
													)}
												</div>

												{/* Bar */}
												<ReviewHistogram
													count={row.count}
													total={totalReviews}
												/>

												{/* Count */}
												<div className="w-[30px] text-right font-nunito text-[14px] text-[#555]">
													{row.count}
												</div>
											</div>
										))}
									</div>

									{/* jdgm-widget-actions-wrapper */}
									<div
										className={`flex items-center justify-center ${isMin992 ? "mb-0 w-[30%] border-l border-[rgba(16,132,116,0.1)]" : "mb-6"}`}
									>
										<a
											className={`mx-auto block cursor-pointer border-2 border-[#fa8a8a] bg-[#fa8a8a] px-5 py-[10px] text-center text-base text-[16px] leading-none font-bold text-white! no-underline ${isMin992 ? "w-full max-w-[240px]" : "w-full"}`}
											role="button"
											aria-expanded="false"
											onClick={handleClickOpenForm}
										>
											{isFormOpen
												? "Cancel review"
												: "Write a review"}
										</a>
									</div>
								</div>

								{/* jdgm-form-wrapper with slide animation */}
								<div
									className={`overflow-hidden transition-all duration-300 ease-in-out ${
										isFormOpen
											? "max-h-[2000px] opacity-100"
											: "max-h-0 opacity-0"
									}`}
								>
									<div className="border-t border-[rgba(16,132,116,0.1)] py-6">
										<div>
											<form
												noValidate={true}
												className="mx-auto max-w-[600px] px-4"
											>
												<div className="mb-[16px] text-center">
													<div className="mb-[16px] text-[150%] font-bold">
														Write a review
													</div>
													<label className="font mb-2 block text-[16px] text-[#000]">
														Rating
													</label>
													<div className="flex justify-center gap-1">
														{[1, 2, 3, 4, 5].map(
															(star) => (
																<div
																	key={star}
																	role="button"
																	onClick={() =>
																		setRating(
																			star
																		)
																	}
																	onMouseEnter={() =>
																		setHoverRating(
																			star
																		)
																	}
																	onMouseLeave={() =>
																		setHoverRating(
																			0
																		)
																	}
																	className="cursor-pointer focus:outline-none"
																	title={`${star} stars`}
																>
																	<StarIcon
																		type={
																			star <=
																			(hoverRating ||
																				rating)
																				? "full"
																				: "empty"
																		}
																		className="h-[24px] w-[24px] text-primary"
																	/>
																</div>
															)
														)}
													</div>
													<input
														name="score"
														type="hidden"
														value={rating}
													/>

													<div className="mb-[24px]">
														<label className="mb-[8px] inline-block cursor-pointer text-[16px] text-[#000]">
															Review content
														</label>
														<span className="ml-[4px] text-[80%] text-[#7b7b7b]">
															(
															{5000 -
																reviewContent.length}
															)
														</span>
														<textarea
															className="h-[120px] w-full border border-solid border-[#e4e4e4] px-[16px] py-[8px] text-[14px]!"
															placeholder="Start writing here..."
															aria-label="Review content"
															rows={5}
															value={
																reviewContent
															}
															onChange={(e) =>
																setReviewContent(
																	e.target
																		.value
																)
															}
															maxLength={5000}
														></textarea>
													</div>

													{/* Picture/Video Upload */}
													<div className="mb-[24px]">
														<label className="mb-[8px] block text-center text-[16px] text-black">
															Picture/Video
															(optional)
														</label>
														<div className="flex flex-wrap items-center justify-center gap-2">
															{/* Upload button */}
															<div
																className="flex h-[100px] w-[100px] cursor-pointer items-center justify-center border border-dashed border-[#e4e4e4] hover:border-[#999]"
																onClick={() =>
																	fileInputRef.current?.click()
																}
															>
																<svg
																	xmlns="http://www.w3.org/2000/svg"
																	fill="none"
																	viewBox="0 0 24 24"
																	strokeWidth={
																		1.5
																	}
																	stroke="currentColor"
																	className="h-10 w-10 text-[#999]"
																>
																	<path
																		strokeLinecap="round"
																		strokeLinejoin="round"
																		d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
																	/>
																</svg>
															</div>

															{/* Uploaded images */}
															{uploadedImages.map(
																(img) => (
																	<div
																		key={
																			img.id
																		}
																		className="relative h-[100px] w-[100px] border border-solid border-[#e4e4e4]"
																	>
																		{/* Delete button */}
																		<button
																			type="button"
																			className="absolute -top-2 -right-2 z-10 flex h-[22px] w-[22px] items-center justify-center rounded border border-[#ddd] bg-white text-[#666] hover:bg-gray-50"
																			onClick={() =>
																				handleRemoveImage(
																					img.id
																				)
																			}
																			aria-label="Remove image"
																		>
																			<svg
																				className="h-3.5 w-3.5"
																				fill="none"
																				stroke="currentColor"
																				viewBox="0 0 24 24"
																				strokeWidth={
																					2
																				}
																			>
																				<path
																					strokeLinecap="round"
																					strokeLinejoin="round"
																					d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
																				/>
																			</svg>
																		</button>

																		{img.isUploading ? (
																			// Progress ring while uploading
																			<div className="flex h-full w-full items-center justify-center bg-[#f9f9f9]">
																				<div className="relative h-[60px] w-[60px]">
																					<svg
																						className="h-full w-full -rotate-90"
																						viewBox="0 0 36 36"
																					>
																						<circle
																							cx="18"
																							cy="18"
																							r="16"
																							fill="none"
																							stroke="#eee"
																							strokeWidth="3"
																						/>
																						<circle
																							cx="18"
																							cy="18"
																							r="16"
																							fill="none"
																							stroke="#999"
																							strokeWidth="3"
																							strokeDasharray={`${img.progress} 100`}
																							strokeLinecap="round"
																						/>
																					</svg>
																					<span className="absolute inset-0 flex items-center justify-center text-[12px] text-[#666]">
																						{Math.round(
																							img.progress
																						)}

																						%
																					</span>
																				</div>
																			</div>
																		) : (
																			// Thumbnail when done
																			<img
																				src={
																					img.previewUrl
																				}
																				alt="Upload preview"
																				className="h-full w-full object-cover"
																			/>
																		)}
																	</div>
																)
															)}

															<input
																ref={
																	fileInputRef
																}
																type="file"
																name="media"
																className="hidden"
																multiple
																accept="image/gif,image/jpeg,image/jpg,image/png,image/webp"
																aria-label="Choose a review picture/video (optional)"
																onChange={
																	handleFileSelect
																}
															/>
														</div>
													</div>

													{/* Display Name */}
													<div className="mb-[24px]">
														<label className="mb-[8px] inline-block text-[16px] text-[#000]">
															Display name
														</label>
														<span className="ml-[4px] text-[80%] text-[#7b7b7b]">
															(displayed publicly
															like{" "}
															<select
																value={
																	displayNameFormat
																}
																onChange={(e) =>
																	setDisplayNameFormat(
																		e.target
																			.value
																	)
																}
																className="cursor-pointer border-none bg-transparent text-[#fa8a8a]! underline outline-none"
																aria-label="Name format"
															>
																{nameFormatOptions.map(
																	(
																		option
																	) => (
																		<option
																			key={
																				option.value
																			}
																			value={
																				option.value
																			}
																		>
																			{
																				option.label
																			}
																		</option>
																	)
																)}
															</select>
															)
														</span>
														<input
															type="text"
															name="reviewer_name"
															value={displayName}
															onChange={(e) =>
																setDisplayName(
																	e.target
																		.value
																)
															}
															placeholder="Display name"
															aria-label="Display name"
															className="mt-[8px] w-full border border-solid border-[#e4e4e4] px-[16px] py-[8px] text-[14px]!"
														/>
													</div>

													{/* Email Address */}
													<div className="mb-[24px]">
														<label className="mb-[8px] block text-[16px] text-[#000]">
															Email address
														</label>
														<input
															type="email"
															name="reviewer_email"
															value={email}
															onChange={(e) => {
																setEmail(
																	e.target
																		.value
																);
																if (emailError)
																	setEmailError(
																		""
																	);
															}}
															placeholder="Your email address"
															aria-label="Email address"
															required
															className={`w-full border border-solid px-[16px] py-[8px] text-[14px]! ${emailError ? "border-red-500" : "border-[#e4e4e4]"}`}
														/>
														{emailError && (
															<p className="mt-1 text-[12px] text-red-500">
																{emailError}
															</p>
														)}
													</div>

													{/* Terms */}
													<div className="mb-[24px]">
														<p className="text-center text-[14px] leading-[1.6] text-[#7b7b7b]">
															How we use your
															data: We'll only
															contact you about
															the review you
															<br />
															and only if
															necessary. By
															submitting your
															review, you agree to
															Judge.
															<br />
															<a
																href="https://judge.me/terms"
																target="_blank"
																rel="nofollow noopener"
																className="text-primary underline"
															>
																terms
															</a>
															,{" "}
															<a
																href="https://judge.me/privacy"
																target="_blank"
																rel="nofollow noopener"
																className="text-primary underline"
															>
																privacy
															</a>{" "}
															and{" "}
															<a
																href="https://judge.me/content-policy"
																target="_blank"
																rel="nofollow noopener"
																className="text-primary underline"
															>
																content
															</a>{" "}
															policies.
														</p>
													</div>

													{/* Action Buttons */}
													<div className="flex items-center justify-center gap-4">
														<a
															href="#"
															role="button"
															onClick={(e) => {
																e.preventDefault();
																handleClickOpenForm();
															}}
															className="cursor-pointer border-2 border-[#fa8a8a]! bg-transparent px-5 py-[10px] text-center text-[14px] leading-none font-bold text-[#fa8a8a]! no-underline"
														>
															Cancel review
														</a>
														<a
															href="#"
															role="button"
															onClick={(e) => {
																e.preventDefault();
																handleSubmitReview();
															}}
															className="cursor-pointer border-2 border-[#fa8a8a]! bg-[#fa8a8a]! px-5 py-[10px] text-center text-[14px] leading-none font-bold text-white! no-underline"
														>
															Submit Review
														</a>
													</div>
												</div>
											</form>
										</div>
									</div>
								</div>
							</div>

							{/*jdgm-row-media - Medal Badge */}
							<div className="flex justify-center py-6">
								<div className="relative text-center">
									<img
										src="https://judgeme-public-images.imgix.net/judgeme/medals-v2-2025-rebranding/auth/diamond.svg?auto=format"
										alt="Judge.me Diamond Authentic Shop medal"
										className="mx-auto h-[80px] w-[80px]"
									/>
									<div className="absolute bottom-[-18px] left-1/2 -translate-x-1/2 px-[4px] py-0 text-center font-nunito-sans text-[12px] leading-[16px] font-bold text-[#4c8eda]">
										100.0
									</div>
								</div>
							</div>

							{/* jdgm-row-actions - Sort Dropdown */}
							<div className="flex justify-start py-[8px]">
								<div className="relative inline-flex items-center">
									<select
										value={sortBy}
										onChange={(e) =>
											handleSortChange(e.target.value)
										}
										className="cursor-pointer appearance-none border-none bg-transparent py-[4px] pr-[24px] pl-0 text-[14px]! font-extrabold text-[#fa8a8a]! outline-none"
										aria-label="Sort dropdown"
									>
										<option value="most-recent">
											Most Recent
										</option>
										<option value="highest-rating">
											Highest Rating
										</option>
										<option value="lowest-rating">
											Lowest Rating
										</option>
										<option value="with-pictures">
											Only Pictures
										</option>
										<option value="pictures-first">
											Pictures First
										</option>
										<option value="videos-first">
											Videos First
										</option>
										<option value="most-helpful">
											Most Helpful
										</option>
									</select>
									<span className="pointer-events-none absolute top-1/2 right-[2px] -translate-y-1/2 text-[14px] text-[#fa8a8a]">
										▾
									</span>
								</div>
							</div>

							{/* jdgm-rev-widg__body - Reviews List */}
							<div className="jdgm-rev-widg__reviews">
								{paginatedReviews.map((review) => (
									<div
										key={review.id}
										className="border-t border-[rgba(16,132,116,0.1)] py-6"
									>
										{/* Review Header */}
										<div className="mb-3 flex items-start justify-between">
											<div>
												{/* Star Rating */}
												<div className="mb-2 flex gap-px">
													{[...Array(5)].map(
														(_, i) => (
															<StarIcon
																key={i}
																type={
																	i <
																	review.rating
																		? "full"
																		: "empty"
																}
																className="h-[16px] w-[16px]"
															/>
														)
													)}
												</div>
												{/* Author */}
												<div className="flex items-center gap-2">
													<span className="relative flex h-[28px] w-[28px] items-center justify-center rounded bg-[#f0f0f0]">
														<svg
															className="h-[16px] w-[16px]"
															viewBox="0 0 24 24"
															fill="none"
															stroke="#fa8a8a"
															strokeWidth="2"
														>
															<path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
														</svg>
														<span className="absolute -right-1 -bottom-1 flex h-[12px] w-[12px] items-center justify-center rounded-sm bg-[#fa8a8a]">
															<svg
																className="h-[8px] w-[8px] text-white"
																viewBox="0 0 24 24"
																fill="currentColor"
															>
																<path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
															</svg>
														</span>
													</span>
													<span className="text-[14px] text-primary">
														{review.author}
													</span>
													{review.isVerified && (
														<span className="rounded bg-[#fa8a8a] px-2 py-0.5 text-[11px] font-bold text-white">
															Verified
														</span>
													)}
												</div>
											</div>
											{/* Date */}
											<span className="text-[13px] text-[#7b7b7b]">
												{review.date}
											</span>
										</div>

										{/* Review Body */}
										<div className="mb-3 flex justify-start">
											<p className="m-0 text-left font-nunito text-[16px] leading-[1.4] font-bold text-[#333]">
												{review.body}
											</p>
										</div>
									</div>
								))}
							</div>

							{/* Pagination */}
							<div className="flex items-center justify-center gap-4 border-t border-[rgba(16,132,116,0.1)] py-6">
								{/* First & Prev arrows - only show if not on page 1 */}
								{currentPage > 1 && (
									<>
										<a
											className="cursor-pointer text-[16px] text-[#fa8a8a]! hover:opacity-70"
											role="button"
											onClick={() => setCurrentPage(1)}
										>
											«
										</a>
										<a
											className="cursor-pointer text-[16px] text-[#fa8a8a]! hover:opacity-70"
											role="button"
											onClick={() =>
												setCurrentPage(currentPage - 1)
											}
										>
											‹
										</a>
									</>
								)}

								{/* Page numbers */}
								{getPageNumbers().map((page) => (
									<a
										key={page}
										className={`cursor-pointer ${
											page === currentPage
												? "text-[24px] font-bold text-black"
												: "text-[16px] text-[#fa8a8a]! italic hover:opacity-70"
										}`}
										role="button"
										onClick={() => setCurrentPage(page)}
									>
										{page}
									</a>
								))}

								{/* Next & Last arrows - only show if not on last page */}
								{currentPage < totalPages && (
									<>
										<a
											className="cursor-pointer text-[16px] text-[#fa8a8a]! hover:opacity-70"
											role="button"
											onClick={() =>
												setCurrentPage(currentPage + 1)
											}
										>
											›
										</a>
										<a
											className="cursor-pointer text-[18px] text-[#fa8a8a]! hover:opacity-70"
											role="button"
											onClick={() =>
												setCurrentPage(totalPages)
											}
										>
											»
										</a>
									</>
								)}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
