import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import ArticleExtras from "../components/ArticleExtras";
import WhatsappChat from "../components/Whatsapp/Index";
import Footer from "../components/Footer/Footer";
import NotFound from "./NotFound";

// Shows an article written in the admin dashboard. Blank lines start a new
// paragraph.
const ArticlePage = () => {
	const { id } = useParams();
	const [article, setArticle] = useState();

	useEffect(() => {
		let active = true;
		setArticle(undefined);
		fetch(`/api/articles/${encodeURIComponent(id)}`)
			.then((res) => (res.ok ? res.json() : null))
			.catch(() => null)
			.then((data) => active && setArticle(data));
		return () => {
			active = false;
		};
	}, [id]);

	if (article === null) return <NotFound />;

	return (
		<>
			<Navbar />
			{article ? (
				<>
					<article className="article-prose">
						<h1 className="article-title">{article.title}</h1>
						{article.image && <img src={article.image} alt="" className="w-full rounded-2xl mb-10" />}
						{(article.content || article.description).split(/\n\s*\n/).map((text, i) => (
							<p key={i} className="m-0 mb-7 whitespace-pre-line">{text.trim()}</p>
						))}
					</article>
					<ArticleExtras />
				</>
			) : (
				<div className="min-h-screen" aria-busy="true" />
			)}
			<WhatsappChat />
			<Footer />
		</>
	);
};

export default ArticlePage;
