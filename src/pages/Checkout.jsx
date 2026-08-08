import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { motion } from "framer-motion";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiMapPin,
  FiCreditCard,
  FiSmartphone,
  FiTruck,
  FiArrowLeft,
  FiLock,
} from "react-icons/fi";

import api, { resolveImageUrl } from "../services/api";
import { clearCart } from "../redux/slices/cartSlice";
import { addToast } from "../redux/slices/uiSlice";
import Spinner from "../components/ui/Spinner";

const FREE_DELIVERY_THRESHOLD = 999;
const DELIVERY_FEE = 49;

const paymentMethods = [
  { id: "cod", label: "Cash on Delivery", icon: <FiTruck /> },
  { id: "upi", label: "UPI", icon: <FiSmartphone /> },
  { id: "card", label: "Credit / Debit Card", icon: <FiCreditCard /> },
];

const inputClass =
  "w-full rounded-2xl border border-leaf-100 bg-white py-3.5 pl-11 pr-4 text-gray-800 shadow-soft outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-leaf-400 focus:ring-4 focus:ring-leaf-100";

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);
  const [payment, setPayment] = useState("cod");
  const [placing, setPlacing] = useState(false);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const freeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const total = subtotal + (freeDelivery ? 0 : DELIVERY_FEE);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setPlacing(true);

    try {
      // Keep using the same backend contract (no auth yet → user_id 1)
      await api.post("/orders", {
        user_id: 1,
        total,
        status: "Pending",
        items: cartItems.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
        })),
      });

      dispatch(clearCart());
      dispatch(
        addToast({ message: "Order placed successfully!", type: "success" })
      );
      navigate("/success", { state: { total } });
    } catch (err) {
      console.error(err);
      dispatch(
        addToast({ message: "Failed to place order. Try again.", type: "error" })
      );
    } finally {
      setPlacing(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <section className="bg-wash flex min-h-[70vh] items-center justify-center px-6">
        <div className="glass max-w-md rounded-3xl p-12 text-center shadow-lift">
          <h1 className="font-display text-3xl font-semibold text-leaf-900">
            Nothing to checkout
          </h1>
          <p className="mt-3 text-gray-500">
            Your cart is empty. Add a few treasures first.
          </p>
          <Link
            to="/products"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-leaf-700 px-7 py-3 font-semibold text-white transition hover:bg-leaf-800"
          >
            <FiArrowLeft /> Browse Products
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-wash min-h-screen py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-10">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-300/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-gold-600">
            Almost There
          </span>
          <h1 className="font-display text-4xl font-semibold text-leaf-900 md:text-5xl">
            Checkout
          </h1>
          <p className="mt-3 text-gray-500">
            Complete your details and place your order.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            className="space-y-6 rounded-[2rem] border border-leaf-100/70 bg-white p-7 shadow-soft md:p-9 lg:col-span-2"
          >
            {/* Contact */}
            <div>
              <h2 className="mb-4 font-display text-2xl font-semibold text-leaf-900">
                Contact Details
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-semibold text-gray-700">
                    Full Name
                  </label>
                  <div className="relative">
                    <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-gray-400" />
                    <input
                      id="name"
                      type="text"
                      placeholder="Enter your full name"
                      className={inputClass}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-semibold text-gray-700">
                    Email
                  </label>
                  <div className="relative">
                    <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-gray-400" />
                    <input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      className={inputClass}
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Delivery */}
            <div>
              <h2 className="mb-4 font-display text-2xl font-semibold text-leaf-900">
                Delivery Address
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-gray-700">
                    Phone Number
                  </label>
                  <div className="relative">
                    <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-gray-400" />
                    <input
                      id="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      className={inputClass}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="address" className="mb-2 block text-sm font-semibold text-gray-700">
                    Delivery Address
                  </label>
                  <div className="relative">
                    <FiMapPin className="absolute left-4 top-4 text-lg text-gray-400" />
                    <textarea
                      id="address"
                      rows="1"
                      placeholder="House, street, city, pincode"
                      className={`${inputClass} resize-none`}
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment */}
            <div>
              <h2 className="mb-4 font-display text-2xl font-semibold text-leaf-900">
                Payment Method
              </h2>
              <div className="grid gap-3 sm:grid-cols-3">
                {paymentMethods.map((method) => {
                  const active = payment === method.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPayment(method.id)}
                      aria-pressed={active}
                      className={`relative flex flex-col items-center gap-2 rounded-2xl border-2 px-4 py-5 text-sm font-bold transition-all duration-300 ${
                        active
                          ? "border-leaf-600 bg-leaf-50 text-leaf-800 shadow-soft"
                          : "border-leaf-100 bg-white text-gray-500 hover:border-leaf-300"
                      }`}
                    >
                      <span className={`text-2xl ${active ? "text-leaf-600" : "text-gray-400"}`}>
                        {method.icon}
                      </span>
                      {method.label}
                      {active && (
                        <motion.span
                          layoutId="payment-dot"
                          className="absolute right-3 top-3 h-3 w-3 rounded-full bg-leaf-600"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              disabled={placing}
              className="btn-shine flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-leaf-600 to-leaf-800 py-4 text-lg font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift disabled:cursor-not-allowed disabled:opacity-70"
            >
              {placing ? (
                <>
                  <Spinner light /> Placing your order…
                </>
              ) : (
                <>
                  <FiLock /> Place Order · ₹{total}
                </>
              )}
            </button>
          </motion.form>

          {/* Order summary */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <div className="rounded-[2rem] border border-leaf-100/70 bg-white p-7 shadow-soft">
              <h2 className="mb-5 font-display text-2xl font-semibold text-leaf-900">
                Order Summary
              </h2>

              <div className="max-h-72 space-y-4 overflow-y-auto pr-1">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <img
                      src={resolveImageUrl(item.image)}
                      alt={item.name}
                      className="h-14 w-14 rounded-xl object-cover"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-bold text-gray-800">{item.name}</p>
                      <p className="text-xs text-gray-400">
                        {item.quantity} × ₹{item.price}
                      </p>
                    </div>
                    <p className="text-sm font-bold text-leaf-800">
                      ₹{item.price * item.quantity}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 space-y-2.5 border-t border-leaf-100 pt-5 text-sm">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-800">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Delivery</span>
                  <span className={`font-semibold ${freeDelivery ? "text-leaf-600" : "text-gray-800"}`}>
                    {freeDelivery ? "FREE" : `₹${DELIVERY_FEE}`}
                  </span>
                </div>
                <div className="flex justify-between border-t border-leaf-100 pt-3 text-lg">
                  <span className="font-bold text-gray-800">Total</span>
                  <span className="font-display text-2xl font-bold text-leaf-900">
                    ₹{total}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Checkout;
