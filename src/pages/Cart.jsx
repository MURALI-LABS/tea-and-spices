import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiShoppingCart, FiArrowLeft } from "react-icons/fi";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../redux/slices/cartSlice";
import CartItem from "../components/cart/CartItem";
import CartSummary from "../components/cart/CartSummary";

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const itemsCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <section className="bg-wash min-h-screen py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-10">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-300/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-gold-600">
            Your Selection
          </span>
          <h1 className="font-display text-4xl font-semibold text-leaf-900 md:text-5xl">
            Shopping Cart
          </h1>
          <p className="mt-3 text-gray-500">
            Review your selected products before checkout.
          </p>
        </div>

        {cartItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[2rem] border border-leaf-100/70 bg-white px-6 py-20 text-center shadow-soft"
          >
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-leaf-50 to-cream-100 text-4xl text-leaf-400">
              <FiShoppingCart />
            </div>
            <h2 className="font-display text-3xl font-semibold text-leaf-900">
              Your cart is empty
            </h2>
            <p className="mt-3 text-gray-500">
              Add some delicious tea and spices to get started.
            </p>
            <Link
              to="/products"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-leaf-600 to-leaf-800 px-8 py-3.5 font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
            >
              <FiArrowLeft /> Start Shopping
            </Link>
          </motion.div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Items */}
            <div className="space-y-4 lg:col-span-2">
              <AnimatePresence initial={false}>
                {cartItems.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{
                      opacity: 0,
                      x: 60,
                      height: 0,
                      marginTop: 0,
                      marginBottom: 0,
                      transition: { duration: 0.3 },
                    }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                  >
                    <CartItem
                      item={item}
                      onIncrease={() => dispatch(increaseQuantity(item.id))}
                      onDecrease={() => dispatch(decreaseQuantity(item.id))}
                      onRemove={() => dispatch(removeFromCart(item.id))}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>

              <Link
                to="/products"
                className="inline-flex items-center gap-2 pt-2 text-sm font-bold text-leaf-700 transition hover:text-leaf-600"
              >
                <FiArrowLeft /> Continue shopping
              </Link>
            </div>

            {/* Summary */}
            <div className="lg:sticky lg:top-32 lg:self-start">
              <CartSummary subtotal={subtotal} itemsCount={itemsCount} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Cart;
