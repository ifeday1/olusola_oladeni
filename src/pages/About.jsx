import React from "react";
import { FiBookOpen, FiShield, FiVolume2, FiCheck } from "react-icons/fi";
import Navbar from "../components/Navbar";
import WhatsappChat from "../components/Whatsapp/Index";
import Footer from "../components/Footer/Footer";
import PhotoHero from "../components/PhotoHero";
import SectionHead from "../components/SectionHead";
import CallToAction from "../components/CallToAction";
import { MarkOutline } from "../components/Logo";
import { SectionTabs } from "../components/PillTabs";
import Hero from "../assets/web/pulpit-agbada.webp";
import Portrait from "../assets/web/cutout-grey.webp";
import Couple from "../assets/web/couple.webp";
import Hands from "../assets/web/preservation.webp";

const credentials = [
	{ title: "Ph.D. in Counselling Psychology", detail: "University of Ibadan, Nigeria" },
	{ title: "Lead Pastor, Winners Baptist Church", detail: "Bariga, Lagos" },
	{ title: "Marriage and family specialist", detail: "Marfam Life Counselling Ministry" },
];

const callings = [
	{
		title: "Proclamation",
		text: "To proclaim the Biblical faith in the Lord Jesus as the ultimate Saviour from the power of sin and darkness.",
		icon: FiVolume2,
	},
	{
		title: "Preservation",
		text: "To preserve people's lives, homes and ministries through discipleship and mentorship, and for spiritual growth.",
		icon: FiShield,
	},
	{
		title: "Production",
		text: "To produce and provide helpful resources in all set-ups, taking the benefit of countless information and communication technology platforms.",
		icon: FiBookOpen,
	},
];

const focusAreas = [
	"Professional and personal purpose achievement",
	"Improved personal relational skills, including work and life",
	"Increased responsibility and persistence",
	"Growth in marriage-building proficiency and capability",
	"Better passion for counselling and encouragement",
];

const About = () => (
	<>
		<Navbar />
		<main>
			<PhotoHero
				image={Hero}
				position="50% 12%"
				title={<>Directing people to Christ, <span className="text-leaf">the great transformer</span></>}
				intro="Equipping people for a productive Christian life through teaching, training and counselling."
			>
				<SectionTabs items={[["Biography", "biography"], ["Callings", "callings"], ["Training focus", "focus"], ["Family", "family"]]} />
			</PhotoHero>

			<section id="biography" className="pt-10 pb-20 md:pb-28">
				<div className="container-x">
					<div className="card overflow-hidden grid lg:grid-cols-[1fr_1.7fr]">
						<div className="relative h-[24rem] lg:h-auto bg-leaf overflow-hidden">
							<MarkOutline heart="#2FA31A" ring="#FFFFFF" className="absolute left-1/2 -translate-x-1/2 top-[8%] w-[125%] max-w-none" />
							<img src={Portrait} alt="Rev. Dr. Olusola Oladeni" className="absolute bottom-0 left-0 h-[94%] w-auto max-w-none" />
						</div>
						<div className="p-7 md:p-12">
							<h2 className="display display-lg">
								A pastor, counsellor <span className="text-leaf">and author</span>
							</h2>
							<p className="body-lg mt-5 text-muted">
								Olusola Oladeni is a called pastor and an ordained
								Baptist minister, a family and marriage counsellor who
								has authored many books and articles. He is spiritually
								gifted in teaching, preaching, counselling, and
								pre-marital and marital relationship building.
							</p>
							<p className="body-lg mt-5 text-muted">
								His Christian and ministerial principles are established
								on Ephesians 4:12: equipping people so that the body of
								Christ may be built up and become mature, attaining the
								whole measure of the fullness of Christ.
							</p>
							<ul className="list-none p-0 m-0 mt-8">
								{credentials.map((c) => (
									<li key={c.title} className="py-4 border-t border-white/20">
										<p className="display display-sm">{c.title}</p>
										<p className="mt-1 mb-0 text-muted">{c.detail}</p>
									</li>
								))}
							</ul>
						</div>
					</div>
				</div>
			</section>

			<section id="callings" className="section bg-surface">
				<div className="container-x">
					<SectionHead title="Three callings," accent="one mission" intro="We exist to equip believers for ministry and spiritual maturity." />
					<div className="grid lg:grid-cols-2 rounded-2xl overflow-hidden border border-leaf/60">
						<div>
							{callings.map(({ title, text, icon: Icon }, i) => (
								<article key={title} className={`p-7 md:p-9 bg-night flex gap-5 ${i ? "border-t border-white/15" : ""}`}>
									<span className="w-12 h-12 shrink-0 rounded-xl bg-leaf text-ink text-xl flex items-center justify-center">
										<Icon aria-hidden="true" />
									</span>
									<div>
										<h3 className="display display-md">{title}</h3>
										<p className="body-lg mt-2 text-muted">{text}</p>
									</div>
								</article>
							))}
						</div>
						<img src={Hands} alt="" loading="lazy" className="w-full h-full min-h-[18rem] object-cover object-[75%_50%]" />
					</div>
				</div>
			</section>

			<section className="bg-mint text-ink">
				<figure className="container-x my-0 py-20 md:py-28 text-center">
					<blockquote className="display display-xl m-0 max-w-6xl mx-auto !text-[clamp(1.9rem,4.4vw,4.2rem)]">
						“To equip his people for works of service, so that the body of
						Christ may be built up.”
					</blockquote>
					<figcaption className="body-lg mt-7 font-normal">Ephesians 4:12</figcaption>
				</figure>
			</section>

			<section id="focus" className="section">
				<div className="container-x grid lg:grid-cols-[1fr_1.5fr] gap-10 lg:gap-16">
					<h2 className="display display-lg">
						What every session <span className="text-leaf">works toward</span>
					</h2>
					<ul className="list-none p-0 m-0 border-b border-white/20">
						{focusAreas.map((area) => (
							<li key={area} className="flex items-center gap-5 py-5 border-t border-white/20">
								<span className="w-9 h-9 shrink-0 rounded-full bg-leaf text-ink flex items-center justify-center">
									<FiCheck aria-hidden="true" />
								</span>
								<span className="text-lg md:text-xl font-normal leading-snug">{area}</span>
							</li>
						))}
					</ul>
				</div>
			</section>

			<section id="family" className="pb-20 md:pb-28">
				<div className="container-x">
					<div className="card overflow-hidden grid lg:grid-cols-2">
						<img
							src={Couple}
							alt="Rev. Dr. Olusola Oladeni and his wife, Esther"
							loading="lazy"
							className="w-full h-full max-h-[38rem] object-cover object-top"
						/>
						<div className="self-center p-7 md:p-14">
							<h2 className="display display-lg">
								Married to <span className="text-leaf">his Gem</span>
							</h2>
							<p className="body-lg mt-5 text-muted">
								He is happily married to his Gem, Esther Adegbenjo,
								and they are blessed with biological and spiritual
								children, a living testimony of the marriages this
								ministry exists to build.
							</p>
						</div>
					</div>
				</div>
			</section>

			<CallToAction />
		</main>
		<WhatsappChat />
		<Footer />
	</>
);

export default About;
