import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { PiLeafFill } from "react-icons/pi";
import { FiArrowLeft } from "react-icons/fi";

const NotFound = () => {
  return (
    <section className="bg-wash flex min-h-[80vh] items-center justify-center px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="glass max-w-xl rounded-3xl p-12 text-center shadow-lift"
      >
        <motion.div
          animate={{ rotate: [0, 8, -8, 0] }}
          transition={{ repeat: Infinity, duration: 3.5 }}
          className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-leaf-600 to-leaf-800 text-4xl text-gold-400 shadow-lg"
        >
          <PiLeafFill />
        </motion.div>

        <p className="font-display text-8xl font-bold text-gradient leading-none">
          404
        </p>

        <h1 className="font-display mt-4 text-3xl font-semibold text-leaf-900">
          This page has steeped away
        </h1>

        <p className="mt-4 leading-7 text-gray-500">
          The page you're looking for doesn't exist or may
          have been moved. Let's get you back to something
          warm and wonderful.
        </p>

        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-leaf-600 to-leaf-800 px-8 py-3.5 font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
        >
          <FiArrowLeft />
          Back to Home
        </Link>
      </motion.div>
    </section>
  );
};

export default NotFound;
