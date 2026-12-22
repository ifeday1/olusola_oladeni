import React, { useRef } from "react";
import { useInView } from "framer-motion";

// The ministry's interlocking hearts-and-ring mark, in brand colours by
// default. Pass heart/ring to recolour it on red or dark backgrounds.
export const LogoMark = ({ heart = "#E0201D", ring = "#1EBF00", className = "" }) => (
	<svg viewBox="4 -4 423 250" className={className} aria-hidden="true">
		<path d="M396.13 34.4001C365.63 3.90012 296.23 -8.49988 235.93 51.9001C229.93 57.9001 224.53 64.4001 219.73 71.4001C230.83 87.8001 237.43 104.4 240.33 120.2C248.73 104 261.33 87.0001 277.63 70.7001C320.63 27.7001 360.13 23.6001 379.73 43.2001C408.03 71.5001 388.33 122.1 344.93 165.4C294.23 216.1 260.83 216.1 240.93 196.1C237.23 192.4 234.23 188 232.23 183.2C229.03 189.6 225.03 195.6 220.33 201C221.73 202.6 223.23 204.2 224.83 205.8C256.33 237.3 323.43 247.3 383.33 187.3C431.03 139.6 436.33 74.6001 396.13 34.4001Z" fill={heart} />
		<path d="M195.03 188.4C168.63 214.8 116.63 198.7 69.53 151.7C26.53 108.7 22.43 69.2 42.03 49.6C70.33 21.3 120.93 41 164.23 84.4C173.13 93.1 181.33 102.6 188.73 112.6C192.53 97.9 198.93 84 207.53 71.5C201.33 62.4 194.23 53.9 186.33 46.1C138.53 -1.69997 73.43 -6.89999 33.33 33.3C2.82999 63.8 -9.57001 133.2 50.83 193.6C92.33 235.1 160.43 249.2 204.83 204.8C205.93 203.7 207.03 202.5 208.13 201.3C204.03 196.6 200.43 191.6 197.33 186.2C196.63 186.8 195.83 187.6 195.03 188.4Z" fill={heart} />
		<path d="M214.43 0C271.23 0 313.53 49.8 313.53 117.3C313.53 202.1 258.93 242.4 214.43 242.4C151.63 242.4 113.43 184.3 113.43 125.6C113.43 40.3 171.23 0 214.43 0ZM208.93 17.8C181.13 17.8 156.13 48.7 156.13 109.4C156.13 175.9 181.63 224.1 218.93 224.1C247.13 224.1 270.73 200.5 270.73 128.8C270.83 67.5 249.03 17.8 208.93 17.8Z" fill={ring} />
		<path d="M203.33 185.9C217.33 169.9 219.03 146 194.83 112.4C188.53 137.3 190.43 163.3 203.33 185.9Z" fill={ring} />
		<path d="M226.03 183.2C234.83 165.7 238.53 143.7 234.23 120.1C221.93 144 218.73 166.3 226.03 183.2Z" fill={heart} />
		<path d="M234.23 120.1C231.33 104.3 224.73 87.8 213.63 71.3C205.03 83.8 198.63 97.7001 194.83 112.4C219.03 145.9 217.33 169.9 203.33 185.9C206.43 191.3 210.03 196.3 214.13 201C218.83 195.6 222.83 189.6 226.03 183.2C218.73 166.3 221.93 144 234.23 120.1Z" fill={ring} />
	</svg>
);

// Outline of the mark that draws itself, ring by ring, the first time it
// scrolls into view. Used large behind portraits and on the home page.
export const MarkOutline = ({ className = "", heart = "#E0201D", ring = "#1EBF00", width = 30 }) => {
	const ref = useRef(null);
	const inView = useInView(ref, { once: true, amount: 0.3 });

	return (
		<svg
			ref={ref}
			viewBox="0 -5 460 265"
			fill="none"
			strokeWidth={width}
			strokeLinecap="round"
			className={`mark-draw ${inView ? "is-drawn" : ""} ${className}`}
			aria-hidden="true"
		>
			<path pathLength="1" stroke={heart} d="M230 235 C 90 205 20 120 45 60 C 70 5 150 10 200 70 C 245 125 262 190 230 235 Z" />
			<path pathLength="1" stroke={heart} d="M230 235 C 370 205 440 120 415 60 C 390 5 310 10 260 70 C 215 125 198 190 230 235 Z" />
			<path pathLength="1" stroke={ring} d="M230 20 C 275 20 305 65 305 125 C 305 190 275 238 230 238 C 185 238 155 190 155 125 C 155 65 185 20 230 20 Z" />
		</svg>
	);
};
