// Mock reviews for Sculptique Landing
// Each review contains: id, name, isVerified, rating, date, content

export interface Review {
	id: string;
	name: string;
	isVerified: boolean;
	rating: number;
	date: string;
	content: string;
}

function randomDate(start: Date, end: Date) {
	return new Date(
		start.getTime() + Math.random() * (end.getTime() - start.getTime())
	);
}

function randomName() {
	const names = [
		"Anonymous",
		"Donabeth Houx",
		"Dawn Camacho",
		"Emily Tran",
		"Michael Lee",
		"Sarah Kim",
		"John Smith",
		"Jessica Brown",
		"David Wilson",
		"Linda Martinez",
		"Chris Evans",
		"Sophia Turner",
		"James Clark",
		"Olivia Harris",
		"Daniel Lewis",
		"Emma Walker",
		"Matthew Hall",
		"Ava Allen",
		"Lucas Young",
		"Mia King",
		"Benjamin Wright",
		"Charlotte Scott",
	];
	return names[Math.floor(Math.random() * names.length)];
}

function randomContent() {
	const contents = [
		"Pretty sure I’m seeing improvement in the smoothness of my skin after 30 days. Will continue with confidence it’s working.",
		"One month and I’ve already seen a difference!",
		"I LOVE THEM! My legs have gone from late stage 2 to late one!!! Oh my gosh! It’s a miracle! I no longer have to worry about elephantitus in my future! Thank you so much!!!!!!",
		"It took me about 60 days to notice a difference in smoothness. My husband noticed which is why I purchased another round. I’m happy.",
		"I have noticed a difference on my swelling.",
		"My skin feels firmer and looks healthier after using this for a few weeks.",
		"Noticeable reduction in swelling and discomfort. Highly recommend!",
		"I was skeptical at first, but after two months, the results are clear.",
		"My friends have commented on how much better my legs look.",
		"Easy to use and effective. Will buy again.",
		"I feel more confident wearing shorts now!",
		"The best product I’ve tried for my condition.",
		"Visible results in less than a month. Impressed!",
		"My doctor noticed the improvement too.",
		"I wish I had found this sooner.",
		"Great value for the price. Works as advertised.",
		"I’m on my third order. Love it!",
		"No side effects and great results.",
		"Customer service was helpful and friendly.",
		"I recommend this to all my friends.",
		"It’s become part of my daily routine.",
		"Thank you for making such a wonderful product!",
	];
	return contents[Math.floor(Math.random() * contents.length)];
}

function randomRating() {
	return 5; // All reviews in the screenshot are 5 stars
}

function randomVerified() {
	return Math.random() < 0.85; // 85% verified
}

function pad(num: number) {
	return num < 10 ? "0" + num : num;
}

function formatDate(date: Date) {
	return `${pad(date.getMonth() + 1)}/${pad(date.getDate())}/${date.getFullYear()}`;
}

export const mockReviews: Record<string, Review> = Array.from(
	{ length: 110 },
	(_, i) => {
		const date = randomDate(new Date(2025, 10, 1), new Date(2025, 11, 31));
		return {
			id: `review-${i + 1}`,
			name: randomName(),
			isVerified: randomVerified(),
			rating: randomRating(),
			date: formatDate(date),
			content: randomContent(),
		};
	}
).reduce(
	(acc, review) => {
		acc[review.id] = review;
		return acc;
	},
	{} as Record<string, Review>
);
