import React from "react";
import type { TestimonialVideo } from "../../types/index.type";

interface VideoCardProps {
	video: TestimonialVideo;
}

export default function VideoCard({ video }: VideoCardProps) {
	const videoRef = React.useRef<HTMLVideoElement>(null);
	const [isPlaying, setIsPlaying] = React.useState(false);

	const togglePlay = () => {
		if (videoRef.current) {
			if (isPlaying) {
				videoRef.current.pause();
			} else {
				videoRef.current.play();
			}
			setIsPlaying(!isPlaying);
		}
	};

	return (
		<div
			className="group relative aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-lg bg-gray-200"
			onClick={togglePlay}
		>
			<video
				ref={videoRef}
				playsInline
				poster={video.poster}
				className="h-full w-full object-cover"
				onEnded={() => setIsPlaying(false)}
			>
				<source src={video.videoSrc} type="video/mp4" />
			</video>

			{/* Play Button Overlay */}
			{!isPlaying && (
				<div className="absolute inset-0 flex items-center justify-center bg-black/20 transition-all group-hover:bg-black/30">
					<img
						src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/mingcute_play-fill.png?v=1752485519"
						className="h-14 w-14 transition-transform duration-300 group-hover:scale-110"
						alt="Play"
					/>
				</div>
			)}
		</div>
	);
}
