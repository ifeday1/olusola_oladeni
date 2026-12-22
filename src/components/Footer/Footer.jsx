import React from "react";
import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { LogoMark } from "../Logo";
import { EMAIL, PHONE, PHONE_HREF, WHATSAPP, navLinks, socials } from "../../utils/site";

const linkClass = "inline-block py-2 text-muted no-underline hover:text-leaf transition-colors";

const LinkList = ({ title, links }) => (
	<nav aria-label={title}>
		<h2 className="display display-sm mb-3">{title}</h2>
		<ul className="list-none p-0 m-0">
			{links.map((l) => (
				<li key={l.path}>
					<Link to={l.path} className={linkClass}>{l.name}</Link>
				</li>
			))}
		</ul>
	</nav>
);

const Footer = () => (
	<footer className="bg-black">
		<div className="container-x pt-16 md:pt-20 pb-10">
			{/* Stay connected */}
			<div className="card p-7 md:p-12 grid lg:grid-cols-2 gap-8 items-center">
				<div>
					<h2 className="display display-md uppercase">Stay connected</h2>
					<p className="body-lg mt-3 max-w-lg text-muted">
						Daily encouragement, teaching and ministry updates on
						WhatsApp and social media.
					</p>
				</div>
				<div className="flex flex-wrap items-center gap-3 lg:justify-end">
					<a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-leaf">
						<FaWhatsapp aria-hidden="true" /> Chat on WhatsApp
					</a>
					{socials.map(({ label, href, icon: Icon }) => (
						<a
							key={label}
							href={href}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={label}
							className="round-btn !w-14 !h-14 !border-white/40 text-white"
						>
							<Icon />
						</a>
					))}
				</div>
			</div>

			<div className="mt-16 md:mt-24 grid sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.6fr] gap-12">
				<div>
					<LogoMark className="h-14 w-auto" />
					<p className="body-lg mt-5 max-w-xs text-muted">To influence, build, and transform the total person.</p>
				</div>
				<LinkList title="Quick links" links={navLinks.slice(0, 4)} />
				<LinkList title="Ministry" links={navLinks.slice(4)} />
				<div>
					<h2 className="display display-sm mb-3">Contact</h2>
					<a href={`mailto:${EMAIL}`} className={linkClass}>{EMAIL}</a>
					<br />
					<a href={PHONE_HREF} className={linkClass}>{PHONE}</a>
					<address className="not-italic py-2 leading-relaxed text-muted">
						5, Adebayo Adekoya Street,
						<br />
						New Garage Bariga, Lagos, Nigeria
					</address>
				</div>
			</div>

			<div className="mt-14 pt-8 border-t border-white/25 flex flex-col sm:flex-row justify-between gap-2 text-[15px] text-muted">
				<p className="m-0">© {new Date().getFullYear()} Olusola Oladeni. All rights reserved.</p>
				<p className="m-0">
					Designed by{" "}
					<a
						href="https://web-portfilo-git-master-ifeday1.vercel.app/"
						target="_blank"
						rel="noopener noreferrer"
						className="text-white underline underline-offset-4 hover:text-leaf"
					>
						Ifeday Concepts
					</a>
				</p>
			</div>
		</div>
	</footer>
);

export default Footer;
