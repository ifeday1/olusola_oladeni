import React from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

// Progress dashes plus previous/next buttons for the sliders.
const SlideControls = ({ count, index, onChange, label }) => (
	<div className="flex items-center justify-between gap-6">
		<div className="flex gap-2.5" aria-hidden="true">
			{Array.from({ length: count }, (_, i) => (
				<span key={i} className={`h-[3px] rounded-full transition-all duration-300 ${i === index ? "w-10 bg-leaf" : "w-6 bg-current opacity-40"}`} />
			))}
		</div>
		<div className="flex gap-3">
			<button type="button" className="round-btn" onClick={() => onChange((index - 1 + count) % count)} aria-label={`Previous ${label}`}>
				<FiChevronLeft />
			</button>
			<button type="button" className="round-btn" onClick={() => onChange((index + 1) % count)} aria-label={`Next ${label}`}>
				<FiChevronRight />
			</button>
		</div>
	</div>
);

export default SlideControls;
