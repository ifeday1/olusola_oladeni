import React from "react";
import { Link } from "react-router-dom";
import { MarkOutline } from "./Logo";
import Portrait from "../assets/web/cutout-blue.webp";

// Red band before the footer; the portrait breaks out of the top edge.
const CallToAction = () => (
	<section className="bg-red mt-10 lg:mt-24">
		<div className="container-x grid lg:grid-cols-[1.3fr_1fr] gap-x-12">
			<div className="py-20 lg:py-28 self-center">
				<h2 className="display display-xl !text-[clamp(2.2rem,4.5vw,4.4rem)]">Transformation is not accidental. It is intentional.</h2>
				<p className="body-lg mt-5 max-w-xl">Book a session for counselling, mentorship or prayer, and take the next step.</p>
				<Link to="/contact" className="btn-ink mt-9 hover:!bg-white hover:!text-ink">
					Begin your journey
				</Link>
			</div>
			<div className="relative h-[22rem] sm:h-[28rem] lg:h-auto">
				<MarkOutline heart="#A91310" ring="#4FCB35" className="absolute left-1/2 -translate-x-1/2 top-0 lg:-top-6 w-[115%] max-w-[46rem]" />
				<img
					src={Portrait}
					alt="Rev. Dr. Olusola Oladeni"
					loading="lazy"
					className="absolute bottom-0 left-1/2 -translate-x-1/2 h-full lg:h-[calc(100%+5rem)] w-auto max-w-none"
				/>
			</div>
		</div>
	</section>
);

export default CallToAction;
