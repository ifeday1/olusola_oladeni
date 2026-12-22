import React from "react";
import { FiSearch } from "react-icons/fi";

// Search pill, shared by Books and Articles. `children` holds an optional
// sort menu at the right-hand end.
export const SearchPill = ({ query, onQuery, placeholder, children }) => (
	<div className="flex items-center w-full md:w-[27rem] min-h-[3.5rem] pl-5 rounded-full border border-white/40 focus-within:border-leaf transition-colors">
		<FiSearch className="shrink-0 text-xl" aria-hidden="true" />
		<input
			type="search"
			aria-label={placeholder}
			placeholder={placeholder}
			value={query}
			onChange={(e) => onQuery(e.target.value)}
			className="flex-1 min-w-0 px-4 py-2 bg-transparent text-white placeholder:text-muted focus:outline-none"
		/>
		{children}
	</div>
);

export const CategoryChips = ({ categories, active, onChange }) => (
	<div className="snap-row gap-3 mb-10" role="group" aria-label="Filter by category">
		{categories.map((c) => (
			<button
				key={c}
				type="button"
				onClick={() => onChange(c)}
				aria-pressed={active === c}
				className={`chip ${active === c ? "bg-white text-ink" : "bg-surface-light text-white hover:bg-leaf hover:text-ink"}`}
			>
				{c}
			</button>
		))}
	</div>
);

export const NoResults = ({ title, onReset }) => (
	<div className="card p-8 md:p-12">
		<h3 className="display display-md">{title}</h3>
		<p className="body-lg mt-3 mb-7 text-muted">Try a different search or category.</p>
		<button type="button" onClick={onReset} className="btn-leaf">
			Clear search and filters
		</button>
	</div>
);
