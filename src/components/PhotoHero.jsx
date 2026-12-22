import React from "react";

// Full-width photo that fades into the page, with centred copy along the
// bottom so faces stay clear above it. `position` is the image's
// object-position; `tall` fills the screen (home page).
const PhotoHero = ({ image, position = "50% 20%", title, intro, tall = false, children }) => (
	<header
		className={`relative isolate flex flex-col justify-end overflow-hidden ${
			tall ? "min-h-[max(42rem,100svh)] pb-20 md:pb-28" : "min-h-[38rem] md:min-h-[42rem] pb-12"
		}`}
	>
		<img src={image} alt="" className="absolute inset-0 -z-10 w-full h-full object-cover" style={{ objectPosition: position }} />
		<div className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/60 via-45% to-night/10" />
		<div className="container-x text-center pt-72">
			<h1 className="display display-xl max-w-5xl mx-auto">{title}</h1>
			{intro && <p className="body-lg mt-5 max-w-2xl mx-auto">{intro}</p>}
			{children && <div className="mt-9">{children}</div>}
		</div>
	</header>
);

export default PhotoHero;
