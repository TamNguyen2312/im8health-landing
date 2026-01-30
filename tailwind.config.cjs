module.exports = {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			screens: {
				sm750: "750px",
			},
			fontFamily: {
				sans: ["Open Sans", "serif"],
				serif: ["Lora", "serif"],
				nunito: ["Nunito"],
				lora: ["Lora", "serif"],
			},
		},
	},
	plugins: [
		// ...
		require("@tailwindcss/line-clamp"),
		require("@tailwindcss/aspect-ratio"),
	],
};
