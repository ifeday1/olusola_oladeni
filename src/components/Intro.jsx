import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MarkOutline } from "./Logo";

const KEY = "intro-seen";

const alreadySeen = () => {
	try {
		return Boolean(sessionStorage.getItem(KEY));
	} catch {
		return true;
	}
};

// Opening moment: the logo draws itself, then fades to reveal the page.
// Plays once per visit, and is skipped for people who prefer less motion.
const Intro = () => {
	const reduced = useReducedMotion();
	const [show, setShow] = useState(() => !alreadySeen() && !window.location.pathname.startsWith("/admin"));

	useEffect(() => {
		if (!show) return undefined;
		const timer = setTimeout(() => {
			try {
				sessionStorage.setItem(KEY, "1");
			} catch {
				// Storage unavailable: the intro simply plays again next time
			}
			setShow(false);
		}, 2600);
		return () => clearTimeout(timer);
	}, [show]);

	if (reduced) return null;

	return (
		<AnimatePresence>
			{show && (
				<motion.div
					className="fixed inset-0 z-[200] flex items-center justify-center bg-night cursor-pointer"
					onClick={() => setShow(false)}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.6 }}
					aria-hidden="true"
				>
					<MarkOutline className="w-56 md:w-80" />
				</motion.div>
			)}
		</AnimatePresence>
	);
};

export default Intro;
