import { motion } from "framer-motion";
import heroImage from "../../assets/images/hero.jpg";

const Hero = () => {
  return (
    <section
      className="relative h-screen bg-cover bg-center"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/55"></div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="max-w-7xl mx-auto px-6">

          <motion.h1
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-white leading-tight"
          >
            Premium Tea <br /> & Spices
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-6 max-w-xl text-lg text-gray-200"
          >
            Experience handpicked teas and authentic spices sourced
            directly from trusted farms. Freshness, purity, and tradition
            delivered to your doorstep.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-10 flex gap-4"
          >
            <button className="rounded-full bg-green-700 px-8 py-4 text-white font-semibold hover:bg-green-800 transition">
              Shop Tea
            </button>

            <button className="rounded-full border border-white px-8 py-4 text-white font-semibold hover:bg-white hover:text-black transition">
              Explore Spices
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;