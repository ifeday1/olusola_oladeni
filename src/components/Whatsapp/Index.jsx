import React, { useState } from "react";
import { FaWhatsapp, FaTimes } from "react-icons/fa";
import { WHATSAPP } from "../../utils/site";

const WhatsappChat = () => {
	const [open, setOpen] = useState(false);

	return (
		<div className="fixed bottom-5 right-5 z-50">
			{open && (
				<div className="absolute bottom-[4.5rem] right-0 w-[min(19rem,calc(100vw-2.5rem))] p-6 card shadow-2xl">
					<h2 className="display display-sm">How can we help?</h2>
					<p className="mt-3 mb-5 leading-relaxed text-muted">
						Send a message for counselling, prayer or bookings.
					</p>
					<a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-leaf w-full">
						<FaWhatsapp aria-hidden="true" />
						Start a chat
					</a>
				</div>
			)}
			<button
				type="button"
				className="w-14 h-14 rounded-full bg-leaf text-ink text-2xl shadow-lg flex items-center justify-center hover:bg-white transition-colors"
				onClick={() => setOpen(!open)}
				aria-expanded={open}
				aria-label={open ? "Close WhatsApp chat" : "Open WhatsApp chat"}
			>
				{open ? <FaTimes className="text-lg" /> : <FaWhatsapp />}
			</button>
		</div>
	);
};

export default WhatsappChat;
export { WhatsappChat };
