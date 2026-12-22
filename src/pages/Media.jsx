import React from "react";
import { FaYoutube } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer/Footer";
import WhatsappChat from "../components/Whatsapp/Index";
import PhotoHero from "../components/PhotoHero";
import SectionHead from "../components/SectionHead";
import CallToAction from "../components/CallToAction";
import { LibraryTabs } from "../components/PillTabs";
import { VideoCard, VideoPlayerProvider } from "../components/VideoPlayer";
import { useMessages } from "../utils/content";
import { YOUTUBE } from "../utils/site";

import Red from "../assets/web/pulpit-red.webp";
import White from "../assets/web/pulpit-white.webp";
import Stripe from "../assets/web/pulpit-stripe.webp";
import Agbada from "../assets/web/pulpit-agbada.webp";
import Blue from "../assets/web/pulpit-blue.webp";

const moments = [
	{ src: Agbada, alt: "Dr. Oladeni preaching in a cream agbada" },
	{ src: White, alt: "Dr. Oladeni at the lectern with an open Bible" },
	{ src: Stripe, alt: "Dr. Oladeni speaking with a microphone" },
	{ src: Blue, alt: "Dr. Oladeni ministering in a clerical collar" },
];

const Media = () => {
	const { videos, shorts, images, audio } = useMessages();
	const [latest, ...rest] = videos;

	return (
	<VideoPlayerProvider>
		<Navbar />
		<main>
			<PhotoHero
				image={Red}
				position="50% 24%"
				title={<>Watch and <span className="text-leaf">grow</span></>}
				intro="Bible-centred messages to strengthen your faith, your home and your leadership."
			>
				<LibraryTabs />
			</PhotoHero>

			<section className="pt-14 pb-20 md:pb-28">
				<div className="container-x">
					<SectionHead title="Latest" accent="messages">
						<a href={YOUTUBE} target="_blank" rel="noopener noreferrer" className="btn-white">
							<FaYoutube className="text-red text-xl" aria-hidden="true" /> Subscribe on YouTube
						</a>
					</SectionHead>
					<VideoCard video={latest} large className="mb-12" />
					<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-10">
						{rest.map((v) => (
							<VideoCard key={v.id} video={v} />
						))}
					</div>
				</div>
			</section>

			{audio.length > 0 && (
				<section className="pb-20 md:pb-28">
					<div className="container-x">
						<SectionHead title="Audio" accent="messages" />
						<div className="grid md:grid-cols-2 gap-5">
							{audio.map((a) => (
								<div key={a.src} className="card p-6">
									<h3 className="display display-sm mb-4">{a.title}</h3>
									<audio controls preload="none" src={a.src} className="w-full" />
								</div>
							))}
						</div>
					</div>
				</section>
			)}

			<section className="section bg-surface">
				<div className="container-x">
					<SectionHead title="Short" accent="words" intro="A minute of counsel for husbands, wives and singles.">
						<a href={`${YOUTUBE}/shorts`} target="_blank" rel="noopener noreferrer" className="arrow-link">
							See all shorts <FiArrowRight aria-hidden="true" />
						</a>
					</SectionHead>
					<div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-x-4 gap-y-8">
						{shorts.slice(0, 6).map((v) => (
							<VideoCard key={v.id} video={v} vertical />
						))}
					</div>
				</div>
			</section>

			<section className="section">
				<div className="container-x">
					<SectionHead title="From the" accent="pulpit" intro="Teaching, preaching and ministering across churches, conferences and programmes." />
					<div className="grid sm:grid-cols-2 gap-5">
						{[...images, ...moments].map((m) => (
							<img key={m.src} src={m.src} alt={m.alt} loading="lazy" className="w-full aspect-[3/2] object-cover object-[50%_20%] rounded-2xl" />
						))}
					</div>
				</div>
			</section>

			<section className="bg-mint text-ink">
				<figure className="container-x my-0 py-20 md:py-28 text-center">
					<blockquote className="display display-xl m-0 max-w-5xl mx-auto !text-[clamp(1.9rem,4.4vw,4.2rem)]">
						“Faith cometh by hearing, and hearing by the word of God.”
					</blockquote>
					<figcaption className="body-lg mt-7 font-normal">Romans 10:17</figcaption>
				</figure>
			</section>

			<CallToAction />
		</main>
		<WhatsappChat />
		<Footer />
	</VideoPlayerProvider>
	);
};

export default Media;
