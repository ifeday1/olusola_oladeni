import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

// Contact details and links shared across the site.
export const EMAIL = "oladeni2008@yahoo.com";
export const PHONE = "+234 803 4498 307";
export const PHONE_HREF = "tel:+2348034498307";
export const WHATSAPP = "https://wa.me/2348034498307";
export const YOUTUBE = "https://www.youtube.com/@OlusolaOladeni";
export const INSTAGRAM = "https://www.instagram.com/olusolaoladeni/";
export const FACEBOOK = "https://web.facebook.com/ola.oladeni";
export const TWITTER = "https://x.com/oladenisola";
export const LINKEDIN = "https://www.linkedin.com/in/olusola-oladeni-ph-d-3b079183/";
export const AMAZON_AUTHOR = "https://www.amazon.com/olusola-oladeni/e/B09KMXGB6S";

export const socials = [
	{ label: "Facebook", href: FACEBOOK, icon: FaFacebookF },
	{ label: "Instagram", href: INSTAGRAM, icon: FaInstagram },
	{ label: "Twitter", href: TWITTER, icon: FaTwitter },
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
