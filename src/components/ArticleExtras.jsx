import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useScroll } from "framer-motion";
import { FaFacebookF, FaTwitter, FaWhatsapp, FaLink, FaCheck } from "react-icons/fa";
import { useArticles } from "../utils/content";
import { FiArrowRight } from "react-icons/fi";
import SectionHead from "./SectionHead";
import ArticleCard from "./ArticleCard";

// Shown under every long-form article: reading progress, sharing, and
// three more articles to read.
const ArticleExtras = () => {
	const { pathname } = useLocation();
	const articles = useArticles();
	const { scrollYProgress } = useScroll();
	const [copied, setCopied] = useState(false);

	const more = articles.filter((a) => a.link !== pathname).slice(0, 3);
	const share = (base) => window.open(base + encodeURIComponent(window.location.href), "_blank", "noopener");

	const copy = async () => {
		await navigator.clipboard.writeText(window.location.href);
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	};

	const buttons = [
		{ label: "WhatsApp", icon: FaWhatsapp, onClick: () => share("https://wa.me/?text=") },
		{ label: "Facebook", icon: FaFacebookF, onClick: () => share("https://www.facebook.com/sharer/sharer.php?u=") },
		{ label: "Twitter", icon: FaTwitter, onClick: () => share("https://twitter.com/intent/tweet?url=") },
		{ label: copied ? "Link copied" : "Copy link", icon: copied ? FaCheck : FaLink, onClick: copy },
	];

	return (
		<>
			<motion.div
				aria-hidden="true"
				style={{ scaleX: scrollYProgress }}
				className="fixed top-0 inset-x-0 h-1 bg-leaf origin-left z-[110]"
			/>

			<section className="max-w-[46rem] mx-auto px-5 sm:px-8 pb-20 md:pb-28">
				<h2 className="display display-sm mb-4">Share this article</h2>
				<div className="flex flex-wrap gap-2.5">
					{buttons.map(({ label, icon: Icon, onClick }) => (
						<button key={label} type="button" onClick={onClick} className="chip inline-flex items-center gap-2.5 bg-surface-light text-white hover:bg-leaf hover:text-ink">
							<Icon aria-hidden="true" />
							{label}
						</button>
					))}
				</div>
			</section>

			<section className="section bg-surface">
				<div className="container-x">
					<SectionHead title="Keep" accent="reading">
						<Link to="/articles" className="arrow-link">
							All articles <FiArrowRight aria-hidden="true" />
						</Link>
					</SectionHead>
					<div className="grid md:grid-cols-3 gap-5">
						{more.map((a) => (
							<ArticleCard key={a.id} article={a} />
						))}
					</div>
				</div>
			</section>
		</>
	);
};

export default ArticleExtras;
