import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiShield, FiTruck } from "react-icons/fi";

const FREE_DELIVERY_THRESHOLD = 999;
const DELIVERY_FEE = 49;

const CartSummary = ({ subtotal, itemsCount }) => {
  const freeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const progress = Math.min(
    (subtotal / FREE_DELIVERY_THRESHOLD) * 100,
    100
  );
  const remaining = FREE_DELIVERY_THRESHOLD - subtotal;

  return (
    <div className="rounded-3xl border border-leaf-100/70 bg-white p-7 shadow-soft">
      <h2 className="font-display text-2xl font-semibold text-leaf-900">
        Order Summary
      </h2>

      <div className="mt-6 space-y-3.5 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-500">Subtotal ({itemsCount} items)</span>
          <span className="font-bold text-gray-800">₹{subtotal}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Delivery</span>
          {freeDelivery ? (
            <span className="font-bold text-leaf-600">FREE</span>
          ) : (
            <span className="font-bold text-gray-800">₹{DELIVERY_FEE}</span>
          )}
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Taxes</span>
          <span className="font-bold text-gray-800">Included</span>
        </div>
      </div>

      {/* Free delivery progress */}
      <div className="mt-6 rounded-2xl bg-cream-100 p-4">
        {freeDelivery ? (
          <p className="flex items-center gap-2 text-sm font-bold text-leaf-700">
            <FiTruck /> You've unlocked FREE delivery! 🎉
          </p>
        ) : (
          <p className="text-xs font-semibold text-gray-600">
            Add ₹{remaining.toLocaleString("en-IN")} more for{" "}
            <span className="text-leaf-700">FREE delivery</span>
          </p>
        )}
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-leaf-100">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="h-full rounded-full bg-gradient-to-r from-gold-400 to-leaf-600"
          />
        </div>
      </div>

      <div className="mt-6 flex justify-between border-t border-leaf-100 pt-5 text-lg">
        <span className="font-bold text-gray-800">Total</span>
        <span className="font-display text-2xl font-bold text-leaf-900">
          ₹{subtotal + (freeDelivery ? 0 : DELIVERY_FEE)}
        </span>
      </div>

      <Link
        to="/checkout"
        className="btn-shine group mt-7 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-leaf-600 to-leaf-800 py-4 font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
      >
        Proceed to Checkout
        <FiArrowRight className="transition-transform group-hover:translate-x-1" />
      </Link>

      <p className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
        <FiShield /> Secure &amp; encrypted checkout
      </p>
    </div>
  );
};

export default CartSummary;
