import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer/Footer";
import PhotoHero from "../components/PhotoHero";
import SectionHead from "../components/SectionHead";
import CallToAction from "../components/CallToAction";
import { LibraryTabs } from "../components/PillTabs";
import HeroImage from "../assets/web/production.webp";
import { useBooks } from "../utils/content";
import { titleCase } from "../utils/format";
import { AMAZON_AUTHOR } from "../utils/site";
import { SearchPill, CategoryChips, NoResults } from "../components/FilterBar";
import WhatsappChat from "../components/Whatsapp/Index";

const categories = ["All", "Marriage", "Leadership", "Motivation"];

// Get category for each book based on description
const getCategory = (item) => {
	const desc = item.description.toLowerCase();
	if (desc.includes("marriage") || desc.includes("married"))
		return "Marriage";
	if (
		desc.includes("church") ||
		desc.includes("lead") ||
		desc.includes("effective")
	)
		return "Leadership";
	return "Motivation";
};

const Books = () => {
	const books = useBooks();
	const [searchQuery, setSearchQuery] = useState("");
	const [activeCategory, setActiveCategory] = useState("All");

	// Filter books based on search and category
	const filteredBooks = useMemo(() => {
		return books.filter((item) => {
			const matchesSearch = item.description
				.toLowerCase()
				.includes(searchQuery.toLowerCase());
			const matchesCategory =
				activeCategory === "All" ||
				getCategory(item) === activeCategory;
			return matchesSearch && matchesCategory;
		});
	}, [books, searchQuery, activeCategory]);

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
					position="50% 60%"
					title={<>Books for marriage, <span className="text-leaf">leadership and life</span></>}
					intro={`${books.length} titles to strengthen your marriage, your leadership and your walk with God.`}
				>
					<LibraryTabs />
				</PhotoHero>

				<section className="pt-14 pb-20 md:pb-28">
					<div className="container-x">
						<SectionHead title="All" accent="books" className="mb-8">
							<SearchPill query={searchQuery} onQuery={setSearchQuery} placeholder="Search titles" />
						</SectionHead>
						<CategoryChips categories={categories} active={activeCategory} onChange={setActiveCategory} />
						<p className="sr-only" aria-live="polite">{filteredBooks.length} titles shown</p>

						{filteredBooks.length > 0 ? (
							<div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
								{filteredBooks.map((item) => (
									<article key={item.id} className="group card overflow-hidden flex flex-col">
										<a
											href={item.link.trim()}
											target="_blank"
											rel="noopener noreferrer"
											tabIndex={-1}
											aria-hidden="true"
											className="relative block aspect-[4/5] bg-surface-light transition-colors duration-300 group-hover:bg-leaf"
										>
											<img
												src={item.image}
												alt=""
												loading="lazy"
												className="absolute inset-0 m-auto max-w-[78%] max-h-[84%] rounded-sm shadow-xl transition-transform duration-500 ease-out group-hover:-translate-y-2"
											/>
										</a>
										<div className="p-4 sm:p-6 flex flex-col flex-1">
											<h3 className="display display-sm">{titleCase(item.description)}</h3>
											<p className="mt-2 mb-5 text-muted">
												{[getCategory(item), item.price].filter(Boolean).join(", ")}
											</p>
											<div className="mt-auto pt-4 border-t border-white/20 flex flex-wrap justify-between gap-x-4 gap-y-2 font-normal">
												<a href={item.link.trim()} target="_blank" rel="noopener noreferrer" className="text-leaf no-underline hover:text-white">
													{item.buttonLabel}
												</a>
												{item.previewLink && (
													<Link to={item.previewLink} className="text-white no-underline hover:text-leaf">Preview</Link>
												)}
											</div>
										</div>
									</article>
								))}
							</div>
						) : (
							<NoResults title="No books found" onReset={reset} />
						)}

						<div className="mt-12 text-center">
							<a href={AMAZON_AUTHOR} target="_blank" rel="noopener noreferrer" className="btn-white">
								View all on Amazon
							</a>
						</div>
					</div>
				</section>
				<CallToAction />
			</main>
			<WhatsappChat />
			<Footer />
		</>
	);
};

export default Books;
