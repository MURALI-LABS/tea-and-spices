import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
  FiSend,
  FiCheck,
} from "react-icons/fi";

const infoCards = [
  {
    icon: <FiMapPin />,
    title: "Visit Us",
    lines: ["Chennai, Tamil Nadu", "India — 600001"],
  },
  {
    icon: <FiPhone />,
    title: "Call Us",
    lines: ["+91 98765 43210", "Mon–Sat, 9 AM – 7 PM"],
  },
  {
    icon: <FiMail />,
    title: "Email Us",
    lines: ["support@leafy.com", "We reply within 24 hours"],
  },
  {
    icon: <FiClock />,
    title: "Working Hours",
    lines: ["Mon – Sat: 9 AM – 7 PM", "Sunday: Closed"],
  },
];

const Contact = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    e.target.reset();
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section className="bg-wash min-h-screen py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-300/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-gold-600">
            We'd Love to Hear From You
          </span>
          <h1 className="font-display text-4xl font-semibold text-leaf-900 md:text-5xl">
            Contact Us
          </h1>
          <p className="mt-4 text-gray-500">
            Questions about an order, a blend, or a gift? Reach
            out — our team is always happy to help.
          </p>
        </motion.div>

        {/* Info cards */}
        <div className="mb-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {infoCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              className="rounded-3xl border border-leaf-100/80 bg-white p-6 text-center shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-leaf-500 to-leaf-700 text-xl text-white shadow-soft">
                {card.icon}
              </div>
              <h2 className="font-bold text-leaf-900">{card.title}</h2>
              {card.lines.map((line) => (
                <p key={line} className="mt-1 text-sm text-gray-500">
                  {line}
                </p>
              ))}
            </motion.div>
          ))}
        </div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          onSubmit={handleSubmit}
          className="mx-auto max-w-3xl rounded-[2rem] border border-leaf-100/70 bg-white p-8 shadow-soft md:p-10"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-gray-700">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                placeholder="Full name"
                required
                className="w-full rounded-2xl border border-leaf-100 bg-white px-5 py-3.5 text-gray-800 shadow-soft outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-leaf-400 focus:ring-4 focus:ring-leaf-100"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-gray-700">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                placeholder="you@example.com"
                required
                className="w-full rounded-2xl border border-leaf-100 bg-white px-5 py-3.5 text-gray-800 shadow-soft outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-leaf-400 focus:ring-4 focus:ring-leaf-100"
              />
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="contact-subject" className="mb-2 block text-sm font-semibold text-gray-700">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              placeholder="How can we help?"
              required
              className="w-full rounded-2xl border border-leaf-100 bg-white px-5 py-3.5 text-gray-800 shadow-soft outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-leaf-400 focus:ring-4 focus:ring-leaf-100"
            />
          </div>

          <div className="mt-5">
            <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-gray-700">
              Message
            </label>
            <textarea
              id="contact-message"
              rows="5"
              placeholder="Tell us more…"
              required
              className="w-full resize-none rounded-2xl border border-leaf-100 bg-white px-5 py-3.5 text-gray-800 shadow-soft outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-leaf-400 focus:ring-4 focus:ring-leaf-100"
            />
          </div>

          {sent && (
            <motion.p
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5 flex items-center gap-2 rounded-2xl border border-leaf-100 bg-leaf-50 px-4 py-3 text-sm font-semibold text-leaf-700"
              role="status"
            >
              <FiCheck /> Thanks! Your message has been sent — we'll get back to you soon.
            </motion.p>
          )}

          <button
            type="submit"
            className="btn-shine mt-7 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-leaf-600 to-leaf-800 py-4 text-lg font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift sm:w-auto sm:px-10"
          >
            <FiSend /> Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
