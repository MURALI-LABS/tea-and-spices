import { motion, AnimatePresence } from "framer-motion";
import { FiMinus, FiPlus } from "react-icons/fi";

const QuantitySelector = ({ quantity, onIncrease, onDecrease }) => {
  return (
    <div className="inline-flex items-center overflow-hidden rounded-xl border border-leaf-100 bg-cream-50">
      <button
        onClick={onDecrease}
        disabled={quantity <= 1}
        aria-label="Decrease quantity"
        className="flex h-9 w-9 items-center justify-center text-gray-600 transition hover:bg-leaf-100 hover:text-leaf-800 disabled:cursor-not-allowed disabled:opacity-35"
      >
        <FiMinus className="text-sm" />
      </button>

      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={quantity}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.15 }}
          className="w-9 text-center text-sm font-bold text-leaf-900"
        >
          {quantity}
        </motion.span>
      </AnimatePresence>

      <button
        onClick={onIncrease}
        aria-label="Increase quantity"
        className="flex h-9 w-9 items-center justify-center text-gray-600 transition hover:bg-leaf-100 hover:text-leaf-800"
      >
        <FiPlus className="text-sm" />
      </button>
    </div>
  );
};

export default QuantitySelector;
