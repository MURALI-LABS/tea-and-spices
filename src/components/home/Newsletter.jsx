import { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowRight, FiCheck, FiMail } from "react-icons/fi";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-leaf-900 via-leaf-800 to-leaf-950 py-20 md:py-24">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-leaf-400/15 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative mx-auto max-w-3xl px-6 text-center"
      >
        <span className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-gold-400 to-gold-600 text-2xl text-leaf-950 shadow-lg shadow-gold-600/30">
          <FiMail />
        </span>

        <h2 className="font-display text-4xl font-semibold text-white md:text-5xl">
          Join Our Tea Community
        </h2>

        <p className="mt-5 text-lg leading-8 text-leaf-100/90">
          Subscribe to receive exclusive offers, new arrivals,
          and healthy tea tips — straight to your inbox.
        </p>

        {subscribed ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto mt-10 flex max-w-md items-center justify-center gap-3 rounded-full border border-gold-400/40 bg-white/10 px-6 py-4 font-semibold text-gold-300 backdrop-blur-md"
          >
            <FiCheck className="text-xl" />
            You're in! Watch your inbox for fresh offers.
          </motion.div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              aria-label="Email address"
              required
              className="w-full rounded-full border border-white/15 bg-white/10 px-6 py-4 text-white placeholder-leaf-100/60 outline-none backdrop-blur-md transition focus:border-gold-400/70 focus:bg-white/15"
            />
            <button
              type="submit"
              className="btn-shine group flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 px-8 py-4 font-bold text-leaf-950 shadow-lg shadow-gold-600/25 transition hover:-translate-y-0.5"
            >
              Subscribe
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </button>
          </form>
        )}

        <p className="mt-5 text-xs text-leaf-100/50">
          No spam, ever. Unsubscribe anytime.
        </p>
      </motion.div>
    </section>
  );
};

export default Newsletter;
