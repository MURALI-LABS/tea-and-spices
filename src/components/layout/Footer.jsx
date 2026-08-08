import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiArrowRight,
  FiCheck,
} from "react-icons/fi";
import { PiLeafFill } from "react-icons/pi";

const shopLinks = [
  { label: "Tea", to: "/products?category=tea" },
  { label: "Spices", to: "/products?category=spices" },
  { label: "Gift Boxes", to: "/products" },
  { label: "Herbal Collection", to: "/products" },
  { label: "All Products", to: "/products" },
];

const supportLinks = [
  { label: "Contact Us", to: "/contact" },
  { label: "About Us", to: "/about" },
  { label: "Track Order", to: "/cart" },
  { label: "FAQs", to: "/contact" },
  { label: "Shipping Info", to: "/contact" },
];

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="relative overflow-hidden bg-leaf-950 text-white">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-leaf-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 pt-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-leaf-500 to-leaf-800 text-xl text-gold-400 shadow-lg">
                <PiLeafFill />
              </span>
              <span className="font-display text-3xl font-bold">Leafy</span>
            </Link>

            <p className="mt-5 max-w-sm leading-7 text-gray-300">
              Bringing premium tea and authentic spices directly
              from trusted farms to your home. Freshness, purity
              and tradition in every pack.
            </p>

            <div className="mt-6 space-y-3 text-sm text-gray-300">
              <p className="flex items-center gap-3">
                <FiMapPin className="shrink-0 text-gold-400" />
                Chennai, Tamil Nadu, India
              </p>
              <p className="flex items-center gap-3">
                <FiPhone className="shrink-0 text-gold-400" />
                +91 98765 43210
              </p>
              <p className="flex items-center gap-3">
                <FiMail className="shrink-0 text-gold-400" />
                support@leafy.com
              </p>
            </div>
          </div>

          {/* Shop */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 text-lg font-bold text-gold-400">Shop</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="transition hover:translate-x-1 hover:text-white inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 text-lg font-bold text-gold-400">Support</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="transition hover:translate-x-1 hover:text-white inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <h3 className="mb-5 text-lg font-bold text-gold-400">
              Join the Leafy Community
            </h3>
            <p className="text-sm leading-6 text-gray-300">
              Exclusive offers, new arrivals and healthy tea tips
              — straight to your inbox.
            </p>

            {subscribed ? (
              <div className="mt-5 flex items-center gap-3 rounded-2xl border border-leaf-500/40 bg-leaf-500/15 px-4 py-3.5 text-sm font-semibold text-leaf-100">
                <FiCheck className="text-gold-400" />
                You're subscribed! Welcome to the family.
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-5 flex overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-sm focus-within:border-gold-400/60"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Email for newsletter"
                  className="w-full bg-transparent px-4 py-3.5 text-sm text-white placeholder-gray-400 outline-none"
                />
                <button
                  type="submit"
                  className="flex shrink-0 items-center gap-2 bg-gradient-to-r from-gold-500 to-gold-600 px-5 text-sm font-bold text-leaf-950 transition hover:brightness-110"
                >
                  Join <FiArrowRight />
                </button>
              </form>
            )}

            {/* Socials */}
            <div className="mt-6 flex gap-3">
              {[
                { icon: <FaFacebookF />, label: "Facebook" },
                { icon: <FaInstagram />, label: "Instagram" },
                { icon: <FaXTwitter />, label: "X (Twitter)" },
                { icon: <FaYoutube />, label: "YouTube" },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-gray-300 transition hover:-translate-y-1 hover:border-gold-400 hover:bg-gold-400 hover:text-leaf-950"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-xs text-gray-400 md:flex-row">
          <p>© 2026 Leafy. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1">UPI</span>
            <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1">Visa</span>
            <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1">Mastercard</span>
            <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1">COD</span>
          </div>
          <p>Made with 🍃 for tea lovers</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
