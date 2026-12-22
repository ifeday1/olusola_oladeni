import React, { createContext, useContext, useState } from "react";
import { Modal, ModalCloseButton, ModalContent, ModalOverlay } from "@chakra-ui/react";
import { FaPlay } from "react-icons/fa";

const PlayerContext = createContext(() => {});

// Wraps a page so any VideoCard inside it can open the pop-up player.
export const VideoPlayerProvider = ({ children }) => {
	const [video, setVideo] = useState(null);
	const size = video?.vertical
		? "min(92vw, 26rem, calc(80vh * 9 / 16))"
		: "min(94vw, 70rem, calc(80vh * 16 / 9))";

	return (
		<PlayerContext.Provider value={setVideo}>
			{children}
			<Modal isOpen={Boolean(video)} onClose={() => setVideo(null)} isCentered>
				<ModalOverlay bg="blackAlpha.900" zIndex={300} />
				<ModalContent bg="black" color="white" maxW={size} w={size} containerProps={{ zIndex: 301 }} aria-label={video?.title}>
					<ModalCloseButton top="-3rem" right="0" size="lg" />
					{video && (
						<iframe
							src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
							title={video.title}
							allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
							allowFullScreen
							className={`block w-full border-0 rounded-md ${video.vertical ? "aspect-[9/16]" : "aspect-video"}`}
						/>
					)}
				</ModalContent>
			</Modal>
		</PlayerContext.Provider>
	);
};

export const VideoCard = ({ video, vertical = false, large = false, className = "" }) => {
	const play = useContext(PlayerContext);
	const thumb = (name) => `https://i.ytimg.com/vi/${video.id}/${name}.jpg`;

	const picture = (
		<img
			src={thumb(vertical ? "oardefault" : large ? "maxresdefault" : "hq720")}
			// Every video has hqdefault; the sharper sizes can be missing
			onError={(e) => {
				if (!e.currentTarget.src.includes("hqdefault")) e.currentTarget.src = thumb("hqdefault");
			}}
			alt=""
			loading="lazy"
			className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
		/>
	);

	// The channel's thumbnails carry their own lettering, so the title sits below
	return (
		<button
			type="button"
			onClick={() => play({ ...video, vertical })}
			aria-label={`Play: ${video.title}`}
			className={`group block w-full text-left text-white ${className}`}
		>
			<span className={`relative block overflow-hidden rounded-2xl border border-white/10 bg-surface-light ${vertical ? "aspect-[9/16]" : "aspect-video"}`}>
				{picture}
				<span
					className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-red flex items-center justify-center group-hover:bg-leaf group-hover:text-ink transition-colors ${
						large ? "w-16 h-12 md:w-20 md:h-14 text-xl" : "w-14 h-10"
					}`}
				>
					<FaPlay aria-hidden="true" />
				</span>
				{video.length && (
					<span className="absolute bottom-3 right-3 rounded-md bg-black/85 px-2 py-1 text-sm font-normal">{video.length}</span>
				)}
			</span>
			<span className={`display block mt-4 group-hover:text-leaf transition-colors ${large ? "display-md" : vertical ? "text-base !leading-snug !tracking-normal" : "display-sm"}`}>
				{video.title}
			</span>
		</button>
	);
};
