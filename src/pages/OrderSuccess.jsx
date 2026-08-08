import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { FiCheck, FiPackage, FiHome } from "react-icons/fi";

const OrderSuccess = () => {
  const location = useLocation();
  const total = location.state?.total;

  return (
    <section className="bg-wash flex min-h-[80vh] items-center justify-center px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="glass w-full max-w-lg rounded-[2rem] p-10 text-center shadow-lift md:p-12"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.25, type: "spring", stiffness: 260, damping: 18 }}
          className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-leaf-500 to-leaf-800 shadow-lg"
        >
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.45, type: "spring", stiffness: 300, damping: 15 }}
          >
            <FiCheck className="text-5xl text-gold-400" />
          </motion.span>
        </motion.div>

        <h1 className="font-display text-4xl font-semibold text-leaf-900">
          Order Placed Successfully!
        </h1>

        <p className="mt-3 text-gray-500">
          Thank you for shopping with Leafy. A confirmation has
          been sent to your email.
        </p>

        <div className="mx-auto mt-7 flex max-w-xs flex-col gap-3 rounded-2xl border border-leaf-100 bg-white p-5 text-sm shadow-soft">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 font-semibold text-gray-500">
              <FiPackage className="text-leaf-600" /> Order total
            </span>
            <span className="font-display text-xl font-bold text-leaf-900">
              ₹{total ?? 0}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-semibold text-gray-500">Estimated delivery</span>
            <span className="font-bold text-leaf-700">3–5 business days</span>
          </div>
        </div>

        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/products"
            className="btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-leaf-600 to-leaf-800 px-8 py-3.5 font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
          >
            <FiPackage /> Continue Shopping
          </Link>
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-leaf-200 bg-white px-8 py-3.5 font-bold text-leaf-700 transition hover:bg-leaf-50"
          >
            <FiHome /> Back to Home
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default OrderSuccess;
