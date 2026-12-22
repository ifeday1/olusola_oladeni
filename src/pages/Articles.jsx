import React, { useState, useMemo } from "react";
import Navbar from "../components/Navbar";
import WhatsappChat from "../components/Whatsapp/Index";
import Footer from "../components/Footer/Footer";
import PhotoHero from "../components/PhotoHero";
import SectionHead from "../components/SectionHead";
import CallToAction from "../components/CallToAction";
import { LibraryTabs } from "../components/PillTabs";
import HeroImage from "../assets/web/pulpit-white.webp";
import ArticleCard from "../components/ArticleCard";
import { SearchPill, CategoryChips, NoResults } from "../components/FilterBar";
import { useArticles } from "../utils/content";

const categories = ["All", "Marriage", "Courtship", "Leadership", "Purpose", "Christian Living"];

const Articles = () => {
	const allArticles = useArticles();
	const [searchQuery, setSearchQuery] = useState("");
	const [activeCategory, setActiveCategory] = useState("All");
	const [sortBy, setSortBy] = useState("recent");

	// Sort articles based on selection
	const sortedArticles = useMemo(() => {
		const articles = [...allArticles];
		switch (sortBy) {
			case "popular":
				return articles.sort((a, b) => b.views - a.views);
			case "oldest":
				return articles.sort((a, b) => new Date(a.date) - new Date(b.date));
			case "recent":
			default:
				return articles.sort((a, b) => new Date(b.date) - new Date(a.date));
		}
	}, [allArticles, sortBy]);

	// Filter articles based on search and category
	const filteredArticles = useMemo(() => {
		return sortedArticles.filter((item) => {
			const matchesSearch =
				item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
				item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
			const matchesCategory =
				activeCategory === "All" || item.category === activeCategory;
			return matchesSearch && matchesCategory;
		});
	}, [sortedArticles, searchQuery, activeCategory]);

	const reset = () => {
		setSearchQuery("");
		setActiveCategory("All");
	};

	return (
		<>
			<Navbar />
			<main>
				<PhotoHero
					image={HeroImage}
					position="50% 0%"
					title={<>Writing on faith, <span className="text-leaf">love and purpose</span></>}
					intro="Articles to strengthen your faith, your relationships and your sense of calling."
				>
					<LibraryTabs />
				</PhotoHero>

				<section className="pt-14 pb-20 md:pb-28">
					<div className="container-x">
						<SectionHead title="Latest" accent="articles" className="mb-8">
							<SearchPill query={searchQuery} onQuery={setSearchQuery} placeholder="Search articles">
								<select
									aria-label="Sort articles"
									value={sortBy}
									onChange={(e) => setSortBy(e.target.value)}
									className="self-stretch pl-4 mr-5 bg-transparent border-l border-white/40 font-normal text-white cursor-pointer focus:outline-none"
								>
									<option className="text-ink bg-white" value="recent">Latest</option>
									<option className="text-ink bg-white" value="popular">Popular</option>
									<option className="text-ink bg-white" value="oldest">Oldest</option>
								</select>
							</SearchPill>
						</SectionHead>
						<CategoryChips categories={categories} active={activeCategory} onChange={setActiveCategory} />

						{filteredArticles.length > 0 ? (
							<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
								{filteredArticles.map((item) => (
									<ArticleCard key={item.id} article={item} />
								))}
							</div>
						) : (
							<NoResults title="No articles found" onReset={reset} />
						)}
					</div>
				</section>
				<CallToAction />
			</main>
			<WhatsappChat />
			<Footer />
		</>
	);
};

export default Articles;
