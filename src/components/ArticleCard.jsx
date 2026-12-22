import React from "react";
import { Link } from "react-router-dom";
import { titleCase } from "../utils/format";

const ArticleCard = ({ article, as: Heading = "h3", className = "" }) => {
	const image = (
		<img
			src={article.image}
			alt=""
			loading="lazy"
			className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
		/>
	);
	const meta = `${article.category}, ${article.readTime} min read`;

	return (
		<Link to={article.link} className={`group card flex flex-col overflow-hidden no-underline text-white ${className}`}>
			<div className="relative aspect-[16/10] overflow-hidden">{image}</div>
			<div className="p-6 flex flex-col flex-1">
				<p className="m-0 mb-2 text-[15px] text-leaf">{meta}</p>
				<Heading className="display display-sm">{titleCase(article.title)}</Heading>
				<p className="mt-3 mb-6 leading-relaxed text-muted line-clamp-3">{article.excerpt}</p>
				<span className="mt-auto pt-4 border-t border-white/20 font-normal group-hover:text-leaf transition-colors">Read article</span>
			</div>
		</Link>
	);
};

export default ArticleCard;
