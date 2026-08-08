import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiCheckCircle,
  FiInfo,
  FiXCircle,
  FiX,
} from "react-icons/fi";
import { removeToast } from "../../redux/slices/uiSlice";

const toastConfig = {
  success: {
    icon: <FiCheckCircle className="text-leaf-500" />,
    ring: "border-leaf-200",
  },
  info: {
    icon: <FiInfo className="text-gold-500" />,
    ring: "border-gold-300",
  },
  error: {
    icon: <FiXCircle className="text-red-500" />,
    ring: "border-red-200",
  },
};

const ToastItem = ({ toast }) => {
  const dispatch = useDispatch();
  const config = toastConfig[toast.type] || toastConfig.info;

  useEffect(() => {
    const timer = setTimeout(
      () => dispatch(removeToast(toast.id)),
      2600
    );
    return () => clearTimeout(timer);
  }, [dispatch, toast.id]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: 60, transition: { duration: 0.25 } }}
      transition={{ type: "spring", stiffness: 380, damping: 30 }}
      className={`glass pointer-events-auto flex w-80 max-w-[calc(100vw-2rem)] items-center gap-3 rounded-2xl border p-4 shadow-lift ${config.ring}`}
      role="status"
    >
      <span className="text-xl shrink-0">{config.icon}</span>
      <p className="flex-1 text-sm font-semibold text-gray-800">
        {toast.message}
      </p>
      <button
        onClick={() => dispatch(removeToast(toast.id))}
        className="rounded-full p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
        aria-label="Dismiss notification"
      >
        <FiX />
      </button>
    </motion.div>
  );
};

const Toast = () => {
  const toasts = useSelector((state) => state.ui.toasts);

  return (
    <div
      className="pointer-events-none fixed right-4 top-20 z-[100] flex flex-col gap-3"
      aria-live="polite"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default Toast;
