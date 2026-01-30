import type {
	FAQItem,
	Ingredient,
	PricingOption,
	ProductBloating,
	ProductNothing,
	Review,
	ShopIcon,
	TestimonialVideo,
} from "../types/index.type";

export const utilImages = {
	carDelivering:
		"https://trysculptique.com/cdn/shop/files/delivery-truck_181581.png?v=1749555916",
};

export const pressLogos = [
	{
		id: "logo-1",
		src: "https://trysculptique.com/cdn/shop/files/layer1_500x.png?v=1752348678",
		alt: "Press Logo 1",
	},
	{
		id: "logo-2",
		src: "https://trysculptique.com/cdn/shop/files/Grazia-Logo_1_500x.png?v=1752348678",
		alt: "Grazia Logo",
	},
	{
		id: "logo-3",
		src: "https://trysculptique.com/cdn/shop/files/WH_Logo_500x.png?v=1752348678",
		alt: "WH Logo",
	},
];

export const pricingOptions: PricingOption[] = [
	{
		id: "1-bottle",
		label: "1 Bottle",
		quantity: 1,
		totalBottles: 1,
		price: 31.96,
		originalPrice: 59.95,
		savings: 27.99,
		isSaled: false,
		bonuses: [
			{
				id: "bonus-1",
				description: "Free USA Shipping",
				image: "https://trysculptique.com/cdn/shop/files/delivery-truck_181581.png?v=1749555916",
			},
		],
		subscriptionInfos: [
			{
				id: "sub-info-1",
				description: "Refills Ship Monthly",
			},
			{
				id: "sub-info-2",
				description: "Stop or Cancel Anytime",
				imageUrl:
					"https://cdn.shopify.com/s/files/1/0779/0673/9384/files/clock.webp",
			},
		],
	},
	{
		id: "3-bottles",
		label: "Buy 2 Get 1 Free",
		quantity: 2,
		totalBottles: 3,
		price: 63.92,
		originalPrice: 179.85,
		savings: 115.93,
		popular: true,
		bonuses: [
			{
				id: "bonus-1",
				description: "Free USA Shipping",
				image: "https://trysculptique.com/cdn/shop/files/delivery-truck_181581.png?v=1749555916",
			},
			{
				id: "bonus-2",
				description: "Free Anti-Bloating Protocol E-book",
				image: "https://trysculptique.com/cdn/shop/files/download_5307610.png?v=1749555943",
			},
		],
		isSaled: true,
		subscriptionInfos: [
			{
				id: "sub-info-3",
				description: "Refills Ship Bi-Monthly",
			},
			{
				id: "sub-info-4",
				description: "Stop or Cancel Anytime",
				imageUrl:
					"https://cdn.shopify.com/s/files/1/0779/0673/9384/files/clock.webp",
			},
		],
	},
	{
		id: "5-bottles",
		label: "Buy 3 Get 2 Free",
		quantity: 3,
		totalBottles: 5,
		price: 95.88,
		originalPrice: 299.75,
		savings: 203.87,
		bonuses: [
			{
				id: "bonus-1",
				description: "Free USA Shipping",
				image: "https://trysculptique.com/cdn/shop/files/delivery-truck_181581.png?v=1749555916",
			},
			{
				id: "bonus-2",
				description: "Free Anti-Bloating Protocol E-book",
				image: "https://trysculptique.com/cdn/shop/files/download_5307610.png?v=1749555943",
			},
			{
				id: "bonus-3",
				description: "$20 Gift Card",
				image: "https://trysculptique.com/cdn/shop/files/Kaching-Bundles-Kaching-Bundles-Kaching-Bundles-gift-card_18054896_300x300_300x300_72117561-797d-4e48-9491-3bc1748ce974.png?v=1749556309",
			},
		],
		badge: "$20 Gift Card",
		isSaled: false,
		subscriptionInfos: [
			{
				id: "sub-info-5",
				description: "Refills Ship Every 12 Week",
			},
			{
				id: "sub-info-6",
				description: "Stop or Cancel Anytime",
				imageUrl:
					"https://cdn.shopify.com/s/files/1/0779/0673/9384/files/clock.webp",
			},
		],
	},
];

export const ingredients: Ingredient[] = [
	{
		id: "cleavers",
		name: "Cleavers Extract",
		dosage: "100mg",
		benefit: "Reactivate Lymphatic Pumps",
		description:
			"Restores rhythmic vessel contractions that move lymph through your system. Contains iridoids that 'wake up' muscle cells in vessel walls. 2024 study showed enhanced immune cell activity for better waste clearance.",
		study: "Enhanced NK cell activity in immunosuppressed models",
		studyLink: "#",
		imageDesktop:
			"https://trysculptique.com/cdn/shop/files/Frame_1484580382.png?v=1760698909",
		imageMobile:
			"https://trysculptique.com/cdn/shop/files/Frame_1484580382.png?v=1760698909",
	},
	{
		id: "dandelion",
		name: "Dandelion Extract",
		dosage: "250mg",
		benefit: "Flush Excess Fluid",
		description:
			"Proven gentle diuretic that increases fluid excretion without harsh side effects. Human trial showed statistically significant increase in urination frequency (p<0.05) and excretion ratio (p<0.001).",
		study: "First human pilot study on diuretic effects",
		studyLink: "#",
		imageDesktop:
			"https://trysculptique.com/cdn/shop/files/Frame_1484580382_1.png?v=1760939908",
		imageMobile:
			"https://trysculptique.com/cdn/shop/files/Frame_1484580382_1.png?v=1760939908",
	},
	{
		id: "bromelain",
		name: "Bromelain Powder",
		dosage: "100mg",
		benefit: "Break Down Protein Clogs",
		description:
			"Proteolytic enzyme that clears blockages preventing drainage. Breaks down fibrin proteins creating 'sludge' in vessels. 2024 RCT showed significantly greater reductions in swelling than placebo.",
		study: "As effective as prescription NSAIDs for inflammation",
		studyLink: "#",
		imageDesktop:
			"https://trysculptique.com/cdn/shop/files/image_2.png?v=1760939909",
		imageMobile:
			"https://trysculptique.com/cdn/shop/files/image_2.png?v=1760939909",
	},
	{
		id: "rutin",
		name: "Rutin",
		dosage: "100mg",
		benefit: "Strengthen Vessel Walls",
		description:
			"Reduces vessel permeability so fluid doesn't leak back into tissues. Clinical trials showed average 4.2 cm reduction in limb circumference over 6 months in lymphedema patients.",
		study: "Systematic review of 1,643 participants",
		studyLink: "#",
		imageDesktop:
			"https://trysculptique.com/cdn/shop/files/image_3.png?v=1760939909",
		imageMobile:
			"https://trysculptique.com/cdn/shop/files/image_3.png?v=1760939909",
	},
	{
		id: "burdock",
		name: "Burdock Root Powder",
		dosage: "200mg",
		benefit: "Reduce Inflammation",
		description:
			"Breaks the inflammation-congestion cycle. RCT showed significantly decreased inflammatory markers IL-6 and C-reactive protein (p<0.001). Also supports hormonal balance.",
		study: "42-day trial in osteoarthritis patients",
		studyLink: "#",
		imageDesktop:
			"https://trysculptique.com/cdn/shop/files/Frame_1484580382_2.png?v=1760939909",
		imageMobile:
			"https://trysculptique.com/cdn/shop/files/Frame_1484580382_2.png?v=1760939909",
	},
	{
		id: "echinacea",
		name: "Echinacea purpurea Extract",
		dosage: "500mg",
		benefit: "Boost Immune Clearance",
		description:
			"Enhances lymphocyte activity for better waste removal. Meta-analysis of 30 trials with 5,600+ participants showed 40% reduction in recurrent infections.",
		study: "Increased NK cell cytotoxic activity",
		studyLink: "#",
		imageDesktop:
			"https://trysculptique.com/cdn/shop/files/image_4.png?v=1760939909",
		imageMobile:
			"https://trysculptique.com/cdn/shop/files/image_4.png?v=1760939909",
	},
	{
		id: "kelp",
		name: "Kelp Extract",
		dosage: "30mg",
		benefit: "Support Metabolism",
		description:
			"Provides iodine for thyroid function and healthy metabolic rate. Sluggish thyroid = sluggish lymphatic drainage. Contains fucoxanthin shown to reduce body fat in human trials.",
		study: "Dose-dependent increase in TSH levels",
		studyLink: "#",
		imageDesktop:
			"https://trysculptique.com/cdn/shop/files/Frame_1484580382_3.png?v=1760939909",
		imageMobile:
			"https://trysculptique.com/cdn/shop/files/Frame_1484580382_3.png?v=1760939909",
	},
	{
		id: "lemon",
		name: "Lemon Powder",
		dosage: "50mg",
		benefit: "Antioxidant Protection",
		description:
			"Protects vessels from oxidative damage. RCT showed 145% improvement in vascular function (p<0.001). Supports circulation and metabolic health.",
		study: "Triple-masked trial in 90 participants",
		studyLink: "#",
		imageDesktop:
			"https://trysculptique.com/cdn/shop/files/Frame_1484580382_4.png?v=1760939910",
		imageMobile:
			"https://trysculptique.com/cdn/shop/files/Frame_1484580382_4.png?v=1760939910",
	},
];

export const faqItems: FAQItem[] = [
	{
		id: "faq-1",
		question: "How is this different from lymphatic drops I saw on TikTok?",
		answer: "Lymphatic drops have poor bioavailability—liquid ingredients pass through your digestive system too quickly to be properly absorbed. Most contain only milligrams of herbs (symbolic amounts, not therapeutic doses) and act as basic diuretics that pull water from your bloodstream, not from tissue swelling. Sculptique uses capsules with therapeutic doses (100-500mg per ingredient) that are properly absorbed and work at the cellular level to restore vessel function, break down protein clogs, and strengthen vessel walls—not just make you urinate more.",
	},
	{
		id: "faq-2",
		question: "Why didn't my diet changes work?",
		answer: "Your diet only addressed what goes INTO your system (inflammation from food). It didn't fix your body's broken ability to drain what's already there. That's why you could eat perfectly clean and still wake up bloated—the backed-up lymphatic waste was still pooling in your tissues.",
	},
	{
		id: "faq-3",
		question: "How long until I see results?",
		answer: "Most women notice something within the first week—feeling lighter, less bloated, morning puffiness fading faster. Visible changes happen by weeks 2-3. Transformation becomes undeniable by weeks 4-6. But true restoration takes time—we recommend 90 days for complete results.",
	},
	{
		id: "faq-4",
		question: "Is this safe? Any side effects?",
		answer: "Sculptique contains 100% natural botanical ingredients used safely for centuries. The most common experience is increased urination in the first few days (expected—you're flushing excess fluid). Serious side effects are extremely rare. However, if you have pre-existing conditions or take prescription medications, consult your healthcare provider first.",
	},
	{
		id: "faq-5",
		question: "Can I take this with other supplements?",
		answer: "Yes. Sculptique works synergistically with most supplements. However, if you're taking blood thinners, diuretics, thyroid medication, or immune-suppressing drugs, check with your healthcare provider first.",
	},
	{
		id: "faq-6",
		question: "How do I use it?",
		answer: "Take 2 capsules daily with water. Any time of day (though mornings are ideal). With or without food. Just be consistent.",
	},
	{
		id: "faq-7",
		question: "What if it doesn't work for me?",
		answer: "You have 60 full days to try it. If you don't feel lighter, less bloated, more energized—send it back. Even if you've taken every capsule. We'll refund your purchase immediately. You only keep Sculptique if it works for YOU.",
	},
	{
		id: "faq-8",
		question: "Where is this manufactured?",
		answer: "Sculptique is manufactured in the USA at an FDA-registered, GMP-certified facility. We use Infrared Spectroscopy testing, heavy metal testing, and third-party quality control. Every batch is tested to ensure therapeutic doses with no contaminants.",
	},
	{
		id: "faq-9",
		question: "Why isn't this in stores?",
		answer: "Two reasons: Quality control (we oversee the entire process from sourcing to testing) and price (retail markup would make it cost at least double). By selling direct, we maintain the highest quality while keeping the price affordable.",
	},
	{
		id: "faq-10",
		question: "Is this vegan/gluten-free?",
		answer: "Yes. 100% vegan, gluten-free, sugar-free, no artificial ingredients",
	},
];

export const reviews: Review[] = [
	{
		id: "review-1",
		author: "Sarah M.",
		rating: 5,
		title: "Finally something that actually works!",
		content:
			"I've tried everything for my bloating and swollen legs. After 3 weeks on Sculptique, my ankles are back and I don't look pregnant by evening anymore. My husband even noticed!",
		date: "2024-01-15",
		verified: true,
	},
	{
		id: "review-2",
		author: "Jennifer K.",
		rating: 5,
		title: "Sleeping better than I have in years",
		content:
			"Not only did my puffiness go down, but I'm sleeping through the night for the first time in years. I wake up actually refreshed instead of groggy.",
		date: "2024-01-12",
		verified: true,
	},
	{
		id: "review-3",
		author: "Lisa R.",
		rating: 5,
		title: "My rings fit again!",
		content:
			"I had to stop wearing my wedding ring because my fingers were so swollen. After one month, it slides right on. I'm emotional just writing this.",
		date: "2024-01-10",
		verified: true,
	},
	{
		id: "review-4",
		author: "Patricia H.",
		rating: 5,
		title: "More energy than my 30-year-old self",
		content:
			"I'm 58 and feel better than I did at 30. The brain fog is gone, my joints don't ache, and I have energy to play with my grandkids.",
		date: "2024-01-08",
		verified: true,
	},
	{
		id: "review-5",
		author: "Michelle T.",
		rating: 5,
		title: "Wish I found this sooner",
		content:
			"I spent thousands on treatments and creams. This $32 bottle did more in 2 weeks than years of expensive treatments. Stock up – you'll want more!",
		date: "2024-01-05",
		verified: true,
	},
	{
		id: "review-6",
		author: "Amanda B.",
		rating: 5,
		title: "Doctor recommended, actually works",
		content:
			"My naturopath recommended Sculptique after nothing else worked. Three bottles later, my labs improved and I feel like myself again.",
		date: "2024-01-03",
		verified: true,
	},
];

export const mainProductReview: Review = {
	id: "mainProductReview",
	author: "Margaret Ellison | FL",
	rating: 5,
	title: "Even my husband noticed... the spark came back.",
	content:
		"After years of hiding under coverups, picking apart my body, and feeling disconnected, I finally feel at ease again. I feel less bloated, lighter, like my body is working with me not against me. These past months, I’ve been present. Even my marriage feels renewed, not just in how I look but in how I feel. It’s hard to explain, but once you try it you’ll get it. I’d recommend this to my closest friends without question.",
	date: "2023-11-20",
	verified: true,
	verifyUrl:
		"https://cdn.shopify.com/s/files/1/0917/5649/5191/files/Frame_7966.png?v=1752068267",
	ratingUrl:
		"https://cdn.shopify.com/s/files/1/0917/5649/5191/files/stars-4.5_1.png?v=1752068267",
	avatarUrl:
		"https://trysculptique.com/cdn/shop/files/AI_Nurse_Holding_TORC_2_efcbd677-7242-4cb2-9f99-ad1e3726b19b.png?v=1752500889",
};

export const productFeatures = [
	"Restores your body's natural 24-hour lymphatic cycle",
	"Helps reduce fluid retention and puffiness",
	"Helps fall asleep faster, stay asleep longer",
	"Eliminates joint stiffness and pain",
	"Boosts energy, mental clarity and emotional balance",
];

export const productAtcIcons = [
	{
		id: "product-atc-icon-1",
		title: "60-Day Money-Back Guarantee",
		imageUrl:
			"https://cdn.shopify.com/s/files/1/0917/5649/5191/files/60-days_11622780_1.png?v=1752066864",
	},
	{
		id: "product-atc-icon-2",
		title: "Free Shipping From USA Included ",
		imageUrl:
			"https://cdn.shopify.com/s/files/1/0917/5649/5191/files/Frame_1000003293.png?v=1752066864",
	},
];

export const productBloatings: ProductBloating[] = [
	{
		id: "bloating-1",
		content:
			"Your stomach is flat in the morning, but by evening you look six months pregnant.",
		imageUrl:
			"https://trysculptique.com/cdn/shop/files/Untitled_design_3.png?v=1760689800",
	},
	{
		id: "bloating-2",
		content: 'Your ankles disappear into "kankles" by the end of the day.',
		imageUrl:
			"https://trysculptique.com/cdn/shop/files/Untitled_design_3_1.png?v=1760689799",
	},
	{
		id: "bloating-3",
		content:
			"That dimpled, cottage cheese texture on your thighs won't go away no matter what you try.",
		imageUrl:
			"https://trysculptique.com/cdn/shop/files/Untitled_design_4.png?v=1760689801",
	},
	{
		id: "bloating-4",
		content:
			"You feel foggy and exhausted even after a full night's sleep.",
		imageUrl:
			"https://trysculptique.com/cdn/shop/files/Untitled_design_4_1.png?v=1760689799",
	},
	{
		id: "bloating-5",
		content: "You wake up stiff and achy, like your body aged overnight.",
		imageUrl:
			"https://trysculptique.com/cdn/shop/files/Untitled_design_3_2.png?v=1760689799",
	},
];

export const productNothings: ProductNothing[] = [
	{
		id: "nothing-1",
		imageUrl:
			"https://trysculptique.com/cdn/shop/files/X1.jpg?v=1760943360",
		title: "You cut out gluten, dairy, sugar. You ate clean for months.",
		firstSentence: "Why it failed",
		content:
			"Your diet only addressed what goes IN. It didn't fix your body's broken ability to drain what's already there.",
	},
	{
		id: "nothing-2",
		imageUrl:
			"https://trysculptique.com/cdn/shop/files/X2.jpg?v=1760943359",
		title: "You tried viral lymphatic drops from TikTok.",
		firstSentence: "Why it failed",
		content:
			'They\'re just pricey water with trace herbs. The "active ingredients" are destroyed by stomach acid, and even if absorbed, only act as a mild diuretic. No vessel repair, no protein breakdown—just expensive urine.',
	},
	{
		id: "nothing-3",
		imageUrl:
			"https://trysculptique.com/cdn/shop/files/X3.jpg?v=1760943359",
		title: "You got lymphatic massage or bought compression socks.",
		firstSentence: "Why it failed",
		content:
			"Temporary manual movement. Within 24-48 hours, everything backed up again because your vessels still can't pump on their own.",
	},
];

export const shopIcons: ShopIcon[] = [
	{
		id: "shop-icon-1",
		imageUrl:
			"https://trysculptique.com/cdn/shop/files/ship-min.png?v=1758713222",
		title: "Free Shipping from USA",
		content: "On all orders",
	},
	{
		id: "shop-icon-2",
		imageUrl:
			"https://trysculptique.com/cdn/shop/files/support-min.png?v=1758713216",
		title: "Naturally Supports Your Body",
		content: "Promotes healthy immune cell functions",
	},
	{
		id: "shop-icon-3",
		imageUrl:
			"https://trysculptique.com/cdn/shop/files/natural-min.png?v=1758713216",
		title: "100% Natural Ingredients",
		content: "8 active, natural ingredients",
	},
	{
		id: "shop-icon-4",
		imageUrl:
			"https://trysculptique.com/cdn/shop/files/60-min.png?v=1758713216",
		title: "Try it Risk Free for 60 Days",
		content: "60-day money-back guarantee",
	},
];

// Video data từ HTML gốc
export const testimonialVideos: TestimonialVideo[] = [
	{
		id: "testimonial-video-1",
		videoSrc:
			"https://cdn.shopify.com/videos/c/o/v/014b7db24d12443791bd22d345637ccc.mp4",
		poster: "//trysculptique.com/cdn/shop/files/Screenshot_2025-07-14_at_12.40.11.png?v=1752486039",
	},
	{
		id: "testimonial-video-2",
		videoSrc:
			"https://cdn.shopify.com/videos/c/o/v/4eecdc1058f349628e1c50ba81112b54.mov",
		poster: "//trysculptique.com/cdn/shop/files/Screenshot_2025-07-14_at_16.12.02.png?v=1752498744",
	},
	{
		id: "testimonial-video-3",
		videoSrc:
			"https://cdn.shopify.com/videos/c/o/v/2967808b09114feb9616d295fd2f3557.mp4",
		poster: "//trysculptique.com/cdn/shop/files/Screenshot_2025-07-14_at_15.43.04.png?v=1752497038",
	},
	{
		id: "testimonial-video-4",
		videoSrc:
			"https://cdn.shopify.com/videos/c/o/v/88efaa94523742bdb8f980d66600cde2.mp4",
		poster: "//trysculptique.com/cdn/shop/files/Screenshot_2025-07-14_at_15.43.34.png?v=1752497063",
	},
	{
		id: "testimonial-video-5",
		videoSrc:
			"https://cdn.shopify.com/videos/c/o/v/a7bce8da322747e08ef1ce7c87317c30.mp4",
		poster: "//trysculptique.com/cdn/shop/files/Screenshot_2025-07-14_at_16.11.50.png?v=1752498777",
	},
	{
		id: "testimonial-video-6",
		videoSrc:
			"https://cdn.shopify.com/videos/c/o/v/3a117937ae264508b440a6972ebcb6a1.mp4",
		poster: "//trysculptique.com/cdn/shop/files/Screenshot_2025-07-14_at_15.43.10.png?v=1752497092",
	},
	{
		id: "testimonial-video-7",
		videoSrc:
			"https://cdn.shopify.com/videos/c/o/v/27085ed5be5c4c38ad579f0fdae8aefa.mp4",
		poster: "//trysculptique.com/cdn/shop/files/Screenshot_2025-07-14_at_15.44.54.png?v=1752497118",
	},
	{
		id: "testimonial-video-8",
		videoSrc:
			"https://cdn.shopify.com/videos/c/o/v/a4ab9e815f3446ea8b84292627ec2a10.mp4",
		poster: "//trysculptique.com/cdn/shop/files/Screenshot_2025-07-14_at_15.46.37.png?v=1752497216",
	},
	{
		id: "testimonial-video-9",
		videoSrc:
			"https://cdn.shopify.com/videos/c/o/v/68b2aa06fab44d968723e052a14d87d5.mp4",
		poster: "//trysculptique.com/cdn/shop/files/Screenshot_2025-07-14_at_15.45.36.png?v=1752497166",
	},
	{
		id: "testimonial-video-10",
		videoSrc:
			"https://cdn.shopify.com/videos/c/o/v/0ec8de99a9c3459da6c53e18c0eeab3c.mp4",
		poster: "//trysculptique.com/cdn/shop/files/Screenshot_2025-07-14_at_15.47.12.png?v=1752497252",
	},
];
