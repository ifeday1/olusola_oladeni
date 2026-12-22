import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

// Contact details and links shared across the site.
export const EMAIL = "oladeni2008@yahoo.com";
export const PHONE = "+234 803 4498 307";
export const PHONE_HREF = "tel:+2348034498307";
export const WHATSAPP = "https://wa.me/2348034498307";
export const YOUTUBE = "https://www.youtube.com/@OlusolaOladeni";
export const INSTAGRAM = "https://instagram.com/olusola_oladeni";
export const AMAZON_AUTHOR = "https://www.amazon.com/olusola-oladeni/e/B09KMXGB6S";

export const socials = [
	{ label: "Facebook", href: "https://web.facebook.com/olusolaoladeniministries", icon: FaFacebookF },
	{ label: "Instagram", href: INSTAGRAM, icon: FaInstagram },
	{ label: "Twitter", href: "https://twitter.com/olusola_oladeni", icon: FaTwitter },
	{ label: "YouTube", href: YOUTUBE, icon: FaYoutube },
];

export const navLinks = [
	{ name: "Home", path: "/" },
	{ name: "About", path: "/about" },
	{ name: "Books", path: "/books" },
	{ name: "Articles", path: "/articles" },
	{ name: "Media", path: "/media" },
	{ name: "Feeds", path: "/feeds" },
	{ name: "Contact", path: "/contact" },
];
