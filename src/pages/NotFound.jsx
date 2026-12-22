import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer/Footer";
import PhotoHero from "../components/PhotoHero";
import Hands from "../assets/web/preservation.webp";

const NotFound = () => (
	<>
		<Navbar />
		<main>
			<PhotoHero image={Hands} title="We can't find that page" intro="It may have been moved, or the link may be out of date.">
				<div className="flex flex-wrap justify-center gap-4">
					<Link to="/" className="btn-leaf">Go to the home page</Link>
					<Link to="/articles" className="btn-glass">Browse articles</Link>
				</div>
			</PhotoHero>
		</main>
		<Footer />
	</>
);

export default NotFound;
