import { useIsMobile } from "../../../../hooks/use-mobile";

export default function Banner() {
	const isMobile = useIsMobile({ breakpoint: 678 });

	const src = isMobile
		? "https://trysculptique.com/cdn/shop/files/CTA_Button_Add_To_Cart_8b5e7dd2-d716-4b24-a339-d8f27d86e61a.png?v=1766758486"
		: "https://trysculptique.com/cdn/shop/files/CTA_Button_Add_To_Cart_8b5e7dd2-d716-4b24-a339-d8f27d86e61a.png?v=1766758486";

	return (
		<img
			className="block w-full"
			src={src}
			loading="lazy"
			alt="Add to cart banner"
			onError={(e) => {
				console.log("Image failed:", src);
				(e.currentTarget as HTMLImageElement).style.outline =
					"2px solid red";
			}}
		/>
	);
}
