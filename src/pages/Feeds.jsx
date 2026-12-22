import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer/Footer";
import PhotoHero from "../components/PhotoHero";
import SectionHead from "../components/SectionHead";
import CallToAction from "../components/CallToAction";
import HeroImage from "../assets/web/pulpit-stripe.webp";
import WhatsappChat from "../components/Whatsapp/Index";
import { posts } from "../utils/posts";
import { INSTAGRAM, YOUTUBE } from "../utils/site";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaLinkedinIn } from "react-icons/fa";

const platforms = [
	{
		name: "Facebook",
		handle: "@olusolaoladeniministries",
		blurb: "Updates, inspirational posts and conversation with the community.",
		action: "Follow the page",
		href: "https://web.facebook.com/olusolaoladeniministries",
		icon: FaFacebookF,
	},
	{
		name: "Instagram",
		handle: "@olusola_oladeni",
		blurb: "Daily posts, stories and moments from ministry life.",
		action: "Follow",
		href: "https://instagram.com/olusola_oladeni",
		icon: FaInstagram,
	},
	{
		name: "YouTube",
		handle: "@OlusolaOladeni",
		blurb: "Sermons, teachings and video messages.",
		action: "Subscribe",
		href: YOUTUBE,
		icon: FaYoutube,
	},
	{
		name: "Twitter / X",
		handle: "@olusola_oladeni",
		blurb: "Short words of encouragement and quick updates.",
		action: "Follow",
		href: "https://twitter.com/olusola_oladeni",
		icon: FaTwitter,
	},
	{
		name: "LinkedIn",
		handle: "Olusola Oladeni",
		blurb: "Leadership, counselling and professional work.",
		action: "Connect",
		href: "https://linkedin.com/in/olusola-oladeni",
		icon: FaLinkedinIn,
	},
];

const Feeds = () => (
	<>
		<Navbar />
		<main>
			<PhotoHero
				image={HeroImage}
				position="50% 8%"
				title={<>Follow along <span className="text-leaf">every day</span></>}
				intro="Daily encouragement, teaching and ministry updates, on whichever platform you use."
			>
				<a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="btn-leaf">
					<FaInstagram aria-hidden="true" /> Follow on Instagram
				</a>
			</PhotoHero>

			<section className="pt-14 pb-20 md:pb-28">
				<div className="container-x">
					<SectionHead title="Find us" accent="online" />
					<ul className="list-none p-0 m-0 grid sm:grid-cols-2 lg:grid-cols-6 gap-5">
						{platforms.map(({ name, handle, blurb, action, href, icon: Icon }, i) => (
							<li key={name} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
								<a href={href} target="_blank" rel="noopener noreferrer" className="group card h-full p-6 md:p-7 flex flex-col no-underline text-white hover:border-leaf transition-colors">
									<span className="w-12 h-12 rounded-xl bg-leaf text-ink text-xl flex items-center justify-center">
										<Icon aria-hidden="true" />
									</span>
									<span className="display display-md mt-5">{name}</span>
									<span className="mt-1 text-muted break-words">{handle}</span>
									<span className="mt-4 mb-6 leading-relaxed">{blurb}</span>
									<span className="mt-auto pt-4 border-t border-white/20 font-normal text-leaf">{action}</span>
								</a>
							</li>
						))}
					</ul>
				</div>
			</section>

			<section className="section bg-surface">
				<div className="container-x">
					<SectionHead title="Recent" accent="posts" />
					<div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
						{posts.slice(0, 5).map((p, i) => (
							<a
								key={p.src}
								href={INSTAGRAM}
								target="_blank"
								rel="noopener noreferrer"
								className={`block overflow-hidden rounded-2xl aspect-square ${i === 0 ? "col-span-2 row-span-2" : ""}`}
							>
								<img src={p.src} alt={p.alt} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105" />
							</a>
						))}
					</div>
				</div>
			</section>

			<CallToAction />
		</main>
		<WhatsappChat />
		<Footer />
	</>
);

export default Feeds;
