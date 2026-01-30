export interface Product {
	id: string;
	name: string;
	price: number;
	originalPrice: number;
	images: string[];
	features: string[];
}

export interface ProductAtcIcon {
	id: string;
	title: string;
	imageUrl?: string;
}

export interface PricingOption {
	id: string;
	label: string;
	quantity: number;
	totalBottles: number;
	price: number;
	originalPrice: number;
	savings: number;
	badge?: string;
	popular?: boolean;
	isSaled?: boolean;
	bonuses: PricingBonus[];
	subscriptionInfos: SubscriptionInfo[];
}

export interface Testimonial {
	id: string;
	quote: string;
	author: string;
	location: string;
	image: string;
	rating: number;
}

export interface Ingredient {
	id: string;
	dosage: string;
	imageDesktop?: string;
	imageMobile?: string;
	benefit: string;
	name: string;
	description: string;
	study?: string;
	studyLink?: string;
}

export interface FAQItem {
	id: string;
	question: string;
	answer: string;
}

export interface Review {
	id: string;
	author: string;
	title: string;
	rating: number;
	content: string;
	date: string;
	verified: boolean;
	avatarUrl?: string;
	ratingUrl?: string;
	verifyUrl?: string;
}

export interface ReviewListItem {
	id: string;
	avatarUrl: string;
	star: number;
	name: string;
	title?: string;
	content: string;
	date: string;
}

export interface PricingBonus {
	id: string;
	description: string;
	image: string;
}

export interface SubscriptionInfo {
	id: string;
	description: string;
	imageUrl?: string;
}

export interface ProductBloating {
	id: string;
	content: string;
	imageUrl?: string;
}

export interface ProductNothing {
	id: string;
	imageUrl: string;
	title: string;
	firstSentence: string;
	content: string;
}

export interface ShopIcon {
	id: string;
	imageUrl: string;
	title: string;
	content: string;
}

export interface TestimonialVideo {
	id: string;
	videoSrc: string;
	poster: string;
}

export interface CarouselImage {
	id: string;
	imageUrl: string;
}
