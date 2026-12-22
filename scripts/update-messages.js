// Adds newly uploaded YouTube videos to src/utils/messages.json.
// Run with: npm run messages
// Existing entries (and any titles you have edited) are left alone.
const fs = require("fs");
const path = require("path");

const CHANNEL_ID = "UCStsLuwG3_lYPswa_oY9szA";
const FEED = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
const FILE = path.join(__dirname, "../src/utils/messages.json");

const decode = (s) =>
	s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

// Drop hashtags, emoji and the "|| Olusola Oladeni" suffix
const cleanTitle = (s) =>
	decode(s)
		.split("|")[0]
		.replace(/#\S+/g, "")
		.replace(/\p{Extended_Pictographic}|\uFE0F/gu, "")
		.replace(/\s+/g, " ")
		.trim();

const main = async () => {
	const res = await fetch(FEED, { signal: AbortSignal.timeout(20000) });
	if (!res.ok) throw new Error(`YouTube replied with ${res.status}`);
	const xml = await res.text();

	const data = JSON.parse(fs.readFileSync(FILE, "utf8"));
	const known = new Set([...data.videos, ...data.shorts].map((v) => v.id));
	const fresh = { videos: [], shorts: [] };

	for (const [, entry] of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
		const id = entry.match(/<yt:videoId>([\w-]{11})</)?.[1];
		const title = entry.match(/<title>([\s\S]*?)<\/title>/)?.[1];
		const published = entry.match(/<published>([^<]+)</)?.[1];
		// Only uploads newer than the last run, so removed entries stay removed
		if (!id || !title || known.has(id) || published <= data.updated) continue;
		fresh[entry.includes("/shorts/") ? "shorts" : "videos"].push({ id, title: cleanTitle(title) });
	}

	data.videos.unshift(...fresh.videos);
	data.shorts.unshift(...fresh.shorts);
	data.updated = new Date().toISOString();
	fs.writeFileSync(FILE, `${JSON.stringify(data, null, 2)}\n`);
	console.log(`Added ${fresh.videos.length} messages and ${fresh.shorts.length} shorts.`);
};

main().catch((err) => {
	console.error(`Messages not updated: ${err.message}`);
	process.exit(1);
});
