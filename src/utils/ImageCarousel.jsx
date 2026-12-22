import React, { useRef } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import SectionHead from "../components/SectionHead";
import { posts } from "./posts";

const ImageCarousel = () => {
	const row = useRef(null);

	const move = (dir) => {
		const card = row.current.firstElementChild;
		row.current.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: "smooth" });
	};


	return (
		<section className="section !pt-0 overflow-hidden">
			<div className="container-x">
				<SectionHead title="Premarital and" accent="marital matters" intro="Biblical wisdom for healthy, thriving relationships, one short post at a time." className="mb-0">
					<div className="flex gap-3">
						<button type="button" className="round-btn" onClick={() => move(-1)} aria-label="Previous posts"><FiChevronLeft /></button>
						<button type="button" className="round-btn" onClick={() => move(1)} aria-label="Next posts"><FiChevronRight /></button>
					</div>
				</SectionHead>
			</div>

			<ul
				ref={row}
				className="snap-row gap-5 list-none m-0 mt-12 py-0 px-5 sm:px-8 lg:px-[max(3rem,calc((100vw-88rem)/2+3rem))] scroll-px-5 sm:scroll-px-8 lg:scroll-px-[max(3rem,calc((100vw-88rem)/2+3rem))]"
			>
				{posts.map((p) => (
					<li key={p.src} className="snap-start shrink-0 w-[80vw] sm:w-[24rem] lg:w-[27rem]">
						<img src={p.src} alt={p.alt} loading="lazy" width="900" height="900" className="block w-full h-auto rounded-2xl" />
					</li>
				))}
			</ul>
		</section>
	);
};

export default ImageCarousel;
