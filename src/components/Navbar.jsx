import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { LogoMark } from "./Logo";
import { navLinks } from "../utils/site";

// Floating glass menu that sits over each page's opening photo.
const Navbar = () => {
	const [open, setOpen] = useState(false);
	const { pathname } = useLocation();

	useEffect(() => setOpen(false), [pathname]);

	// While the menu is open: lock page scroll, and let Escape close it
	useEffect(() => {
		if (!open) return undefined;
		const onKey = (e) => e.key === "Escape" && setOpen(false);
		document.body.style.overflow = "hidden";
		window.addEventListener("keydown", onKey);
		return () => {
			document.body.style.overflow = "";
			window.removeEventListener("keydown", onKey);
		};
	}, [open]);

	return (
		<>
			<header className="fixed top-3 md:top-4 inset-x-0 z-[100] px-3 sm:px-6">
				<nav
					className="mx-auto max-w-[80rem] h-[4.25rem] pl-5 sm:pl-7 pr-2 flex items-center justify-between gap-4 rounded-full bg-black/75 backdrop-blur-xl border border-white/15"
					aria-label="Main"
				>
					<Link to="/" className="flex items-center gap-3 no-underline text-white">
						<LogoMark className="h-8 w-auto" />
						<span className="font-display font-bold whitespace-nowrap lg:hidden xl:inline">Olusola Oladeni</span>
					</Link>

					<ul className="hidden lg:flex items-center gap-1 list-none m-0 p-0">
						{navLinks.map((link) => (
							<li key={link.path}>
								<NavLink
									to={link.path}
									end={link.path === "/"}
									className={({ isActive }) =>
										`block px-4 py-2 font-normal no-underline border-b transition-colors ${
											isActive ? "border-leaf text-leaf" : "border-transparent text-white hover:text-leaf"
										}`
									}
								>
									{link.name}
								</NavLink>
							</li>
						))}
					</ul>

					<Link to="/contact" className="btn-leaf !hidden lg:!inline-flex !min-h-[3.1rem] !px-6">
						Book a session
					</Link>
					<button
						type="button"
						className="lg:hidden w-[3.1rem] h-[3.1rem] rounded-full bg-leaf text-ink text-xl flex items-center justify-center"
						onClick={() => setOpen(!open)}
						aria-expanded={open}
						aria-controls="mobile-menu"
						aria-label={open ? "Close menu" : "Open menu"}
					>
						{open ? <FiX /> : <FiMenu />}
					</button>
				</nav>
			</header>

			{open && (
				<div id="mobile-menu" className="lg:hidden fixed inset-0 z-[90] overflow-y-auto bg-night">
					<div className="container-x min-h-full pt-28 pb-8 flex flex-col justify-between gap-8">
						<ul className="list-none m-0 p-0">
							{navLinks.map((link) => (
								<li key={link.path} className="border-b border-white/15">
									<NavLink
										to={link.path}
										end={link.path === "/"}
										className={({ isActive }) =>
											`display block py-3.5 text-[1.75rem] no-underline ${isActive ? "text-leaf" : "text-white"}`
										}
									>
										{link.name}
									</NavLink>
								</li>
							))}
						</ul>
						<Link to="/contact" className="btn-leaf w-full">
							Book a session
						</Link>
					</div>
				</div>
			)}
		</>
	);
};

export default Navbar;
