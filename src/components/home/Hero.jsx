import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FiArrowRight, FiChevronDown, FiStar } from "react-icons/fi";
import { PiLeafFill } from "react-icons/pi";
import heroImage from "../../assets/images/hero.jpg";

const stats = [
  { value: "50+", label: "Curated Products" },
  { value: "10k+", label: "Happy Customers" },
  { value: "100%", label: "Natural & Pure" },
  { value: "4.8★", label: "Average Rating" },
];

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative h-screen min-h-[640px] overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />

      {/* Layered overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-leaf-950/85 via-leaf-950/60 to-leaf-800/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-leaf-950/80 via-transparent to-transparent" />

      {/* Floating decorations */}
      <div className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-gold-500/15 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-10 h-96 w-96 rounded-full bg-leaf-400/20 blur-3xl" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="glass-dark inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-300 md:text-sm"
        >
          <PiLeafFill className="text-gold-400" />
          Farm-fresh · Trusted since 2018
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="font-display mt-6 max-w-3xl text-5xl font-semibold leading-[1.08] text-white md:text-7xl"
        >
          Premium Tea
          <br />
          &amp; <span className="text-gradient">Authentic Spices</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="mt-6 max-w-xl text-base leading-8 text-gray-200 md:text-lg"
        >
          Experience handpicked teas and authentic spices sourced
          directly from trusted farms. Freshness, purity, and
          tradition — delivered to your doorstep.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: "easeOut" }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <button
            onClick={() => navigate("/products?category=tea")}
            className="btn-shine group flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 px-8 py-4 font-bold text-leaf-950 shadow-lg shadow-gold-600/30 transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            Shop Tea
            <FiArrowRight className="transition-transform group-hover:translate-x-1" />
          </button>
          <button
            onClick={() => navigate("/products?category=spices")}
            className="glass-dark rounded-full px-8 py-4 font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/15"
          >
            Explore Spices
          </button>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="mt-16 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-dark rounded-2xl px-4 py-4 text-center backdrop-blur-xl transition hover:bg-white/10"
            >
              <p className="font-display text-2xl font-bold text-gold-400 md:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-gray-300 md:text-xs">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Rating chip */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="glass-dark absolute bottom-24 right-8 hidden items-center gap-3 rounded-2xl px-5 py-3.5 lg:flex"
      >
        <div className="flex text-gold-400">
          {[...Array(5)].map((_, i) => (
            <FiStar key={i} className="fill-current" />
          ))}
        </div>
        <div>
          <p className="text-sm font-bold text-white">4.8/5 rated</p>
          <p className="text-xs text-gray-300">by 2,400+ customers</p>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70"
      >
        <FiChevronDown className="text-3xl" />
      </motion.div>
    </section>
  );
};

export default Hero;
