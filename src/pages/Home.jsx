import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiPlay } from "react-icons/fi";
import Navbar from "../components/Navbar";
import PhotoHero from "../components/PhotoHero";
import SectionHead from "../components/SectionHead";
import SlideControls from "../components/SlideControls";
import { VideoCard, VideoPlayerProvider } from "../components/VideoPlayer";
import CallToAction from "../components/CallToAction";
import Footer from "../components/Footer/Footer";
import WhatsappChat from "../components/Whatsapp/Index";
import ImageCarousel from "../utils/ImageCarousel";
import { useBooks, useMessages } from "../utils/content";
import { titleCase } from "../utils/format";

import Stage from "../assets/web/pulpit-stage.webp";
import Teaching from "../assets/web/pulpit-red.webp";
import Preaching from "../assets/web/pulpit-agbada.webp";
import Ministering from "../assets/web/pulpit-white.webp";
import Speaking from "../assets/web/pulpit-blue.webp";
import Couple from "../assets/web/couple.webp";
import HomeHeart from "../assets/web/home.webp";
import Presence from "../assets/web/presence.webp";

const highlights = [
	{
		label: "Featured article",
		title: "The presence that makes the difference",
		text: "How the presence of God can transform your marriage and bring you closer together.",
		image: Presence,
		cta: "Read now",
		to: "/presence",
	},
	{
		label: "Counselling",
		title: "Build a home that thrives",
		text: "Biblical counsel for couples, families and intending couples.",
		image: Couple,
		cta: "Book a session",
		to: "/contact",
	},
	{
		label: "Messages",
		title: "Watch the latest teachings",
		text: "Messages on marriage, family and Christian living.",
		image: Speaking,
		cta: "Watch now",
		to: "/media",
		icon: FiPlay,
	},
];

const otherStats = [
	[10, "In-depth articles"],
	[4, "Areas of ministry"],
	[3, "Callings, one mission"],
];

const ministries = [
	{
		title: "Marriage and family counselling",
		text: "Biblical counsel for couples and families who want their homes to thrive.",
		image: Couple,
		to: "/contact",
		cta: "Book counselling",
	},
	{
		title: "Premarital guidance",
		text: "Preparing singles and intending couples to build on the right foundation.",
		image: HomeHeart,
		to: "/books",
		cta: "Read the books",
	},
	{
		title: "Leadership development",
		text: "Equipping leaders in church, work and life to serve with integrity.",
		image: Preaching,
		to: "/articles",
		cta: "Read articles",
	},
	{
		title: "Teaching and discipleship",
		text: "Strategic discipleship that grows believers into maturity in Christ.",
		image: Ministering,
		to: "/media",
		cta: "Watch messages",
	},
];

const testimonials = [
	"The questions and answers in this book delivered me from my ignorance.",
	"This book has really helped me in choosing my life partner.",
];

const Highlights = () => {
	const [i, setI] = useState(0);
	const s = highlights[i];
	const cta = (
		<>
			{s.cta}
			<span className="w-10 h-10 rounded-full bg-leaf text-ink flex items-center justify-center">
				{s.icon ? <s.icon /> : <FiArrowRight />}
			</span>
		</>
	);
	const ctaClass = "inline-flex items-center gap-3 pb-2 border-b border-leaf font-normal text-leaf no-underline hover:text-white";

	return (
		<section className="relative z-10 container-x -mt-10" aria-label="Highlights">
			<div className="card max-w-[72rem] mx-auto p-5 md:p-7 grid md:grid-cols-[1.15fr_1fr] gap-7 shadow-2xl">
				<div className="order-2 md:order-1 flex flex-col gap-8 justify-between" aria-live="polite">
					<div className="md:min-h-[15rem]">
						<p className="m-0 mb-5 flex items-center gap-3 font-normal text-leaf">
							<span className="w-10 h-px bg-leaf" aria-hidden="true" />
							{s.label}
						</p>
						<h2 className="display display-lg">{s.title}</h2>
						<p className="body-lg mt-3 mb-5 max-w-md text-muted">{s.text}</p>
						<Link to={s.to} className={ctaClass}>{cta}</Link>
					</div>
					<SlideControls count={highlights.length} index={i} onChange={setI} label="highlight" />
				</div>
				<img src={s.image} alt="" className="order-1 md:order-2 w-full h-60 md:h-full md:max-h-[27rem] object-cover object-[50%_20%] rounded-lg" />
			</div>
		</section>
	);
};

const BookShowcase = () => {
	const allBooks = useBooks();
	const books = allBooks.slice(0, 4);
	const [i, setI] = useState(1);
	const book = books[i];

	return (
		<section className="bg-mint text-ink overflow-hidden">
			<div className="container-x section grid lg:grid-cols-2 gap-14 items-center">
				<div className="relative flex items-center justify-center h-[24rem] sm:h-[34rem]">
					<div className="absolute w-[24rem] sm:w-[33rem] aspect-square rounded-full border border-ink/50" aria-hidden="true" />
					<div className="absolute w-[18rem] sm:w-[25rem] aspect-square rounded-full border border-ink/50" aria-hidden="true" />
					<img src={book.image} alt={`${titleCase(book.description)}, book cover`} className="relative h-[86%] w-auto rounded shadow-2xl" />
				</div>
				<div>
					<div aria-live="polite">
						<h2 className="display display-lg">{book.description}</h2>
						<p className="body-lg mt-4 max-w-xl">
							One of {allBooks.length} books by Dr. Oladeni on marriage,
							leadership and life. Read it on Kindle, or preview a
							teaching first.
						</p>
					</div>
					<div className="mt-8 flex flex-wrap gap-3">
						<a href={book.link.trim()} target="_blank" rel="noopener noreferrer" className="btn-ink">
							{["Buy on Amazon", book.price].filter(Boolean).join(", ")}
						</a>
						<Link to="/books" className="btn border border-ink text-ink hover:bg-leaf">
							Explore all books
						</Link>
					</div>
					<div className="mt-12 pt-6 border-t border-ink/25">
						<SlideControls count={books.length} index={i} onChange={setI} label="book" />
					</div>
				</div>
			</div>
		</section>
	);
};

const Home = () => {
	const messages = useMessages();
	const stats = [[useBooks().length, "Books written"], ...otherStats];

	return (
		<VideoPlayerProvider>
			<Navbar />
			<main>
				<PhotoHero
					tall
					image={Stage}
					position="48% 0%"
					title="Rev. Dr. Olusola Oladeni"
					intro="Pastor, counsellor and author, helping people build thriving marriages, families and lives of purpose in Christ."
				>
					<div className="flex flex-wrap justify-center gap-4">
						<Link to="/media" className="btn-leaf">
							<FiPlay aria-hidden="true" /> Watch now
						</Link>
						<Link to="/contact" className="btn-glass">Book a session</Link>
					</div>
				</PhotoHero>

				<Highlights />

				{/* Who is */}
				<section className="section">
					<div className="container-x grid lg:grid-cols-[2fr_1fr] gap-10 lg:gap-12 items-center">
						<img
							src={Teaching}
							alt="Rev. Dr. Olusola Oladeni teaching"
							loading="lazy"
							className="w-full h-[24rem] sm:h-[32rem] lg:h-[42rem] object-cover object-[60%_20%] rounded-2xl"
						/>
						<div>
							<h2 className="display display-lg">Who is Dr. Oladeni?</h2>
							<p className="body-lg mt-5 text-muted">
								Olusola Oladeni is a called pastor and an ordained
								Baptist minister, Lead Pastor of Winners Baptist
								Church, Bariga, Lagos, and holds a Ph.D. in
								Counselling Psychology.
							</p>
							<p className="body-lg mt-5 text-muted">
								His vision is to direct people to Jesus Christ, the
								great transformer, and to support them through the
								grace of God, through teaching, training,
								counselling and relationship building.
							</p>
							<Link to="/about" className="btn-leaf mt-8">
								Read full biography <FiArrowRight aria-hidden="true" />
							</Link>
						</div>
					</div>
				</section>

				{/* Numbers */}
				<section className="bg-surface">
					<dl className="container-x my-0 py-16 md:py-20 grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6 text-center">
						{stats.map(([value, label]) => (
							<div key={label} className="flex flex-col-reverse gap-2">
								<dt className="text-[17px]">{label}</dt>
								<dd className="display m-0 text-6xl md:text-7xl">{value}</dd>
							</div>
						))}
					</dl>
				</section>

				{/* Teachings */}
				<section className="section">
					<div className="container-x">
						<SectionHead title="Latest" accent="teachings">
							<Link to="/media" className="arrow-link">
								Watch all messages <FiArrowRight aria-hidden="true" />
							</Link>
						</SectionHead>
						<div className="grid lg:grid-cols-3 items-start gap-x-6 gap-y-8">
							{messages.videos.slice(0, 3).map((v, i) => (
								<VideoCard
									key={v.id}
									video={v}
									large={i === 0}
									className={i === 0 ? "lg:col-span-2 lg:row-span-2" : ""}
								/>
							))}
						</div>
					</div>
				</section>

				{/* Ministries */}
				<section className="pb-20 md:pb-28">
					<div className="container-x">
						<SectionHead title="How we" accent="walk with you" intro="Teaching, training and counselling, founded on Ephesians 4:12." />
						<div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
							{ministries.map((m) => (
								<Link key={m.title} to={m.to} className="group card flex flex-col overflow-hidden no-underline text-white">
									<div className="h-60 overflow-hidden">
										<img
											src={m.image}
											alt=""
											loading="lazy"
											className="w-full h-full object-cover object-[55%_15%] transition-transform duration-700 ease-out group-hover:scale-105"
										/>
									</div>
									<div className="p-6 flex flex-col flex-1">
										<h3 className="display display-md">{m.title}</h3>
										<p className="mt-3 mb-6 leading-relaxed text-muted">{m.text}</p>
										<span className="mt-auto pt-4 border-t border-white/20 font-normal group-hover:text-leaf transition-colors">{m.cta}</span>
									</div>
								</Link>
							))}
						</div>
					</div>
				</section>

				<BookShowcase />

				{/* Testimonies */}
				<section className="section">
					<div className="container-x">
						<SectionHead
							title="Stories of"
							accent="changed lives"
							intro="What readers say about Preparing for a Glorious Marriage."
						>
							<Link to="/contact" className="btn-white">
								Share your testimony <FiArrowRight aria-hidden="true" />
							</Link>
						</SectionHead>
						<div className="relative">
							<img
								src={Preaching}
								alt="Rev. Dr. Olusola Oladeni preaching"
								loading="lazy"
								className="w-full h-[22rem] md:h-[40rem] object-cover object-[50%_20%] rounded-2xl"
							/>
							<div className="card relative md:absolute md:bottom-0 md:left-10 mx-4 md:mx-0 -mt-16 md:mt-0 p-7 md:max-w-md md:rounded-b-none">
								{testimonials.map((t, i) => (
									<figure key={t} className={`m-0 ${i ? "mt-6 pt-6 border-t border-white/20" : ""}`}>
										<blockquote className="m-0 text-lg font-normal leading-relaxed">“{t}”</blockquote>
										<figcaption className="mt-2 text-leaf">A reader</figcaption>
									</figure>
								))}
							</div>
						</div>
					</div>
				</section>

				<ImageCarousel />
				<CallToAction />
			</main>
			<WhatsappChat />
			<Footer />
		</VideoPlayerProvider>
	);
};

export default Home;
