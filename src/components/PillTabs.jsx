import React from "react";
import { NavLink } from "react-router-dom";

const wrap = "snap-row w-fit max-w-full mx-auto gap-1 p-1.5 rounded-full bg-surface/95 border border-white/20";
const tab = "shrink-0 min-h-[3rem] px-6 md:px-9 inline-flex items-center rounded-full font-normal no-underline transition-colors";

// Switches between the library pages: books, articles and messages
export const LibraryTabs = () => (
	<nav className={wrap} aria-label="Library">
		{[["Books", "/books"], ["Articles", "/articles"], ["Messages", "/media"]].map(([name, to]) => (
			<NavLink key={to} to={to} className={({ isActive }) => `${tab} ${isActive ? "bg-leaf text-ink" : "text-white hover:text-leaf"}`}>
				{name}
			</NavLink>
		))}
	</nav>
);

// Jumps to sections within one page
export const SectionTabs = ({ items }) => (
	<nav className={wrap} aria-label="On this page">
		{items.map(([name, id]) => (
			<a key={id} href={`#${id}`} className={`${tab} text-white hover:bg-leaf hover:text-ink`}>
				{name}
			</a>
		))}
	</nav>
);
