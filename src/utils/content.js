import { useEffect, useMemo, useState } from "react";
import Fallback from "../assets/web/pulpit-white.webp";
import cardData from "./CardData";
import CardDataArticles from "./CardDataArticles";
import messages from "./messages.json";

// Content added in the admin dashboard is shown ahead of what is built into
// the site. If the server can't be reached, visitors still see the built-in
// content.
const cache = {};

const load = (path) => {
	if (!cache[path]) {
		cache[path] = fetch(path)
			.then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
			.then((data) => (Array.isArray(data) ? data : []))
			.catch(() => {
				delete cache[path];
				return [];
			});
		// Look again after a minute, so new posts appear without a reload
		setTimeout(() => delete cache[path], 60000);
	}
	return cache[path];
};

const useAdded = (path) => {
	const [items, setItems] = useState([]);
	useEffect(() => {
		let active = true;
		load(path).then((data) => active && setItems(data));
		return () => {
			active = false;
		};
	}, [path]);
	return items;
};

// An added item replaces the built-in one with the same name
const combine = (added, builtIn, name) => {
	const names = new Set(added.map((x) => x[name].trim().toLowerCase()));
	return [...added, ...builtIn.filter((x) => !names.has(x[name].trim().toLowerCase()))];
};

export const toArticle = (a) => ({
	...a,
	id: a._id,
	image: a.image || Fallback,
	excerpt: a.excerpt || a.description,
	category: a.category || "Article",
	readTime: a.readTime || Math.max(1, Math.round((a.content || "").split(/\s+/).length / 200)),
	link: `/articles/${a._id}`,
});

export const useArticles = () => {
	const added = useAdded("/api/articles");
	return useMemo(() => combine(added.map(toArticle), CardDataArticles, "title"), [added]);
};

export const useBooks = () => {
	const added = useAdded("/api/books");
	return useMemo(
		() =>
			combine(
				added.map((b) => ({ ...b, id: b._id, image: b.image || Fallback, link: b.link || "/contact" })),
				cardData,
				"description"
			),
		[added]
	);
};

const youtubeId = (url = "") =>
	url.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|shorts\/|live\/|embed\/))([\w-]{11})/)?.[1];

export const useMessages = () => {
	const added = useAdded("/api/media");
	return useMemo(() => {
		const clips = added
			.filter((m) => m.type === "video" && youtubeId(m.url))
			.map((m) => ({ id: youtubeId(m.url), title: m.title, short: m.url.includes("/shorts/") }));
		const known = new Set(clips.map((c) => c.id));
		const rest = (list) => list.filter((v) => !known.has(v.id));
		const files = (type) => added.filter((m) => m.type === type && m.url).map((m) => ({ src: m.url, title: m.title, alt: m.description || m.title }));

		return {
			videos: [...clips.filter((c) => !c.short), ...rest(messages.videos)],
			shorts: [...clips.filter((c) => c.short), ...rest(messages.shorts)],
			images: files("image"),
			audio: files("audio"),
		};
	}, [added]);
};
