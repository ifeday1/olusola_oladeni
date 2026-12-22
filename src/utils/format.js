const SMALL_WORDS = new Set(["a", "an", "and", "as", "at", "but", "by", "for", "in", "of", "on", "or", "the", "to", "with"]);

// Article and book titles are stored in ALL CAPS; render them in title case.
export const titleCase = (s) =>
	s
		.toLowerCase()
		.split(" ")
		.map((word, i, words) => {
			const afterColon = i > 0 && words[i - 1].endsWith(":");
			if (i > 0 && !afterColon && SMALL_WORDS.has(word)) return word;
			return word.replace(/\p{L}/u, (c) => c.toUpperCase());
		})
		.join(" ");

export const formatDate = (dateString) =>
	new Date(dateString).toLocaleDateString("en-US", {
		year: "numeric",
		month: "long",
		day: "numeric",
	});
