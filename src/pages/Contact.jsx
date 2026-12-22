import React, { useRef, useState } from "react";
import { useToast } from "@chakra-ui/react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer/Footer";
import PhotoHero from "../components/PhotoHero";
import HeroImage from "../assets/web/pray.webp";
import { FiCalendar, FiChevronRight, FiHeart, FiMail, FiMessageCircle, FiStar, FiUsers } from "react-icons/fi";
import WhatsappChat from "../components/Whatsapp/Index";
import { EMAIL, PHONE, PHONE_HREF, WHATSAPP, socials } from "../utils/site";

const contactLink = "text-white font-normal text-lg no-underline hover:text-leaf break-words";

// Each card opens the form with the matching subject already chosen
const reasons = [
	{ subject: "counseling", title: "Marriage counselling", text: "Biblical counsel for couples, families and intending couples.", cta: "Ask for counselling", icon: FiHeart },
	{ subject: "booking", title: "Book a session", text: "Arrange a time to meet, or invite Dr. Oladeni to minister.", cta: "Book a session", icon: FiCalendar },
	{ subject: "prayer", title: "Prayer request", text: "Tell us how we can stand with you in prayer.", cta: "Share a request", icon: FiMessageCircle },
	{ subject: "testimony", title: "Share a testimony", text: "Has God used this ministry in your life? We'd love to hear.", cta: "Share your story", icon: FiStar },
	{ subject: "partnership", title: "Partnership", text: "Join hands with the ministry to reach more homes.", cta: "Become a partner", icon: FiUsers },
	{ subject: "other", title: "General enquiry", text: "Questions about the ministry, the books or this website.", cta: "Send an enquiry", icon: FiMail },
];

const Contact = () => {
	const toast = useToast();
	const formRef = useRef(null);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		phone: "",
		subject: "",
		message: "",
	});

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData({
			...formData,
			[name]: value,
		});
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		
		// Basic validation
		if (!formData.name || !formData.email || !formData.message) {
			toast({
				title: "Please fill in required fields",
				description: "Name, email and message are required.",
				status: "warning",
				duration: 3000,
				isClosable: true,
			});
			return;
		}

		setIsSubmitting(true);

		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(formData),
			});

			const data = await response.json();

			if (data.success) {
				toast({
					title: "Message sent",
					description: "Thank you for contacting us. We'll get back to you soon.",
					status: "success",
					duration: 5000,
					isClosable: true,
				});
				// Reset form
				setFormData({
					name: "",
					email: "",
					phone: "",
					subject: "",
					message: "",
				});
			} else {
				toast({
					title: "Your message was not sent",
					description: data.error || "Failed to send message. Please try again.",
					status: "error",
					duration: 5000,
					isClosable: true,
				});
			}
		} catch (error) {
			console.error('Error sending message:', error);
			toast({
				title: "Your message was not sent",
				description: "Please try again, or reach us on WhatsApp.",
				status: "error",
				duration: 5000,
				isClosable: true,
			});
		} finally {
			setIsSubmitting(false);
		}
	};

	const input = (name, label, props = {}) => (
		<div>
			<label htmlFor={name} className="field-label">
				{label}
				{!props.required && <span className="font-light text-muted"> (optional)</span>}
			</label>
			<input id={name} name={name} type="text" value={formData[name]} onChange={handleChange} className="field" {...props} />
		</div>
	);

	const choose = (subject) => {
		setFormData({ ...formData, subject });
		formRef.current.scrollIntoView({ behavior: "smooth" });
		formRef.current.elements.name.focus({ preventScroll: true });
	};

	return (
		<>
			<Navbar />
			<main>
				<PhotoHero
					image={HeroImage}
					position="50% 30%"
					title={<><span className="text-leaf">Speak with</span> Dr. Oladeni</>}
					intro="For counselling, prayer, bookings, testimonies or partnership. We'll respond as soon as possible."
				/>

				<section className="pt-12 pb-20 md:pb-28">
					<div className="container-x">
						<div className="text-center mb-12">
							<h2 className="display display-lg">How can we help?</h2>
							<p className="body-lg mt-3 text-muted">Choose why you're reaching out and we'll take you to the form.</p>
						</div>
						<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
							{reasons.map(({ subject, title, text, cta, icon: Icon }) => (
								<button key={subject} type="button" onClick={() => choose(subject)} className="group card p-6 md:p-7 text-left hover:border-leaf transition-colors flex flex-col items-start">
									<span className="w-11 h-11 rounded-xl bg-leaf text-ink text-xl flex items-center justify-center">
										<Icon aria-hidden="true" />
									</span>
									<span className="display display-sm mt-5">{title}</span>
									<span className="mt-2 mb-5 leading-relaxed text-muted">{text}</span>
									<span className="mt-auto inline-flex items-center gap-2 font-normal text-leaf">
										{cta} <FiChevronRight aria-hidden="true" />
									</span>
								</button>
							))}
						</div>
					</div>
				</section>

				<section className="section bg-surface">
					<div className="container-x grid lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-20">
						<div>
							<h2 className="display display-lg">
								Reach us <span className="text-leaf">directly</span>
							</h2>
							<dl className="m-0 mt-8">
								{[
									["WhatsApp", <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={contactLink}>Chat with us</a>],
									["Phone, Monday to Friday, 8am to 5pm", <a href={PHONE_HREF} className={contactLink}>{PHONE}</a>],
									["Email", <a href={`mailto:${EMAIL}`} className={contactLink}>{EMAIL}</a>],
									["Office", <span className="text-lg font-normal">5, Adebayo Adekoya Street, New Garage Bariga, Lagos</span>],
								].map(([label, value]) => (
									<div key={label} className="py-5 border-t border-white/20">
										<dt className="mb-1 text-muted">{label}</dt>
										<dd className="m-0">{value}</dd>
									</div>
								))}
							</dl>
							<div className="mt-4 flex gap-3">
								{socials.map(({ label, href, icon: Icon }) => (
									<a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="round-btn !w-12 !h-12 !border-white/40 text-white">
										<Icon />
									</a>
								))}
							</div>
						</div>

						<form ref={formRef} onSubmit={handleSubmit} className="self-start bg-surface-light rounded-2xl p-6 sm:p-9 lg:p-11 space-y-6 scroll-mt-28">
							<h2 className="display display-md">Send a message</h2>
							<div className="grid sm:grid-cols-2 gap-6">
								{input("name", "Full name", { required: true, autoComplete: "name" })}
								{input("email", "Email", { required: true, type: "email", autoComplete: "email" })}
								{input("phone", "Phone", { type: "tel", autoComplete: "tel" })}
								<div>
									<label htmlFor="subject" className="field-label">
										Subject<span className="font-light text-muted"> (optional)</span>
									</label>
									<select id="subject" name="subject" value={formData.subject} onChange={handleChange} className="field cursor-pointer">
										<option value="">Select a subject</option>
										{reasons.map((r) => (
											<option key={r.subject} value={r.subject}>{r.title}</option>
										))}
									</select>
								</div>
							</div>
							<div>
								<label htmlFor="message" className="field-label">Message</label>
								<textarea minLength={10} id="message" name="message" value={formData.message} onChange={handleChange} required rows={6} className="field resize-y" />
							</div>
							<button type="submit" disabled={isSubmitting} className="btn-leaf w-full">
								{isSubmitting ? "Sending…" : "Send message"}
							</button>
							<p className="text-muted m-0">We aim to reply within 24 hours.</p>
						</form>
					</div>
				</section>
			</main>
			<WhatsappChat />
			<Footer />
		</>
	);
};

export default Contact;
