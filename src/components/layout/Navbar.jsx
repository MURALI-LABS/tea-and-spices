import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiSearch,
  FiHeart,
  FiShoppingCart,
  FiUser,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { PiLeafFill } from "react-icons/pi";
import { useSelector } from "react-redux";
import { TOKEN_KEY, ROLE_KEY } from "../../services/api";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Shop" },
  { to: "/products?category=tea", label: "Tea" },
  { to: "/products?category=spices", label: "Spices" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const cartItems = useSelector((state) => state.cart.items);
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const wishlistCount = wishlistItems.length;
  const isAdmin =
    localStorage.getItem(ROLE_KEY) === "admin" &&
    !!localStorage.getItem(TOKEN_KEY);

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ROLE_KEY);
    localStorage.removeItem("admin");
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Announcement bar */}
      <div className="bg-gradient-to-r from-leaf-900 via-leaf-800 to-leaf-900 px-4 py-2 text-center text-xs font-semibold tracking-wide text-cream-100 md:text-sm">
        🚚 Free delivery on orders above ₹999 &nbsp;·&nbsp; Cash on Delivery available
      </div>

      {/* Main nav */}
      <div className="glass border-b border-white/40 shadow-soft">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 md:px-6">
          {/* Logo */}
          <Link
            to="/"
            className="group flex items-center gap-2.5"
            aria-label="Leafy — home"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-leaf-600 to-leaf-900 text-xl text-gold-400 shadow-soft transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
              <PiLeafFill />
            </span>
            <span className="font-display text-2xl font-bold tracking-tight text-leaf-900">
              Leafy
            </span>
          </Link>

          {/* Desktop links */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-leaf-700"
                      : "text-gray-600 hover:text-leaf-700"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-gold-500 to-leaf-500"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 md:gap-2.5">
            <Link
              to="/products"
              className="hidden h-10 w-10 items-center justify-center rounded-full text-xl text-gray-600 transition hover:bg-leaf-50 hover:text-leaf-700 sm:flex"
              aria-label="Search products"
            >
              <FiSearch />
            </Link>

            <Link
              to="/wishlist"
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-xl text-gray-600 transition hover:bg-leaf-50 hover:text-leaf-700"
              aria-label={`Wishlist, ${wishlistCount} items`}
            >
              <FiHeart />
              <AnimatePresence>
                {wishlistCount > 0 && (
                  <motion.span
                    key={wishlistCount}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-rose-600 text-[10px] font-bold text-white shadow"
                  >
                    {wishlistCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            <Link
              to="/cart"
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-xl text-gray-600 transition hover:bg-leaf-50 hover:text-leaf-700"
              aria-label={`Cart, ${totalItems} items`}
            >
              <FiShoppingCart />
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.span
                    key={totalItems}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-gold-500 to-gold-600 text-[10px] font-bold text-leaf-950 shadow"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            {isAdmin ? (
              <div className="hidden items-center gap-2 md:flex">
                <Link
                  to="/admin"
                  className="rounded-full bg-leaf-700 px-4 py-2 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-leaf-800"
                >
                  Admin
                </Link>
                <button
                  onClick={handleLogout}
                  className="rounded-full border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden h-10 w-10 items-center justify-center rounded-full text-xl text-gray-600 transition hover:bg-leaf-50 hover:text-leaf-700 md:flex"
                aria-label="Account"
              >
                <FiUser />
              </Link>
            )}

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-2xl text-leaf-800 transition hover:bg-leaf-50 lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: "easeInOut" }}
              className="overflow-hidden border-t border-leaf-100/70 bg-white/90 backdrop-blur-xl lg:hidden"
            >
              <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Mobile">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.label}
                    to={link.to}
                    end={link.to === "/"}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `rounded-xl px-4 py-3 text-sm font-semibold transition ${
                        isActive
                          ? "bg-leaf-50 text-leaf-800"
                          : "text-gray-600 hover:bg-cream-100"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}

                <div className="mt-2 flex items-center gap-2 border-t border-leaf-100/70 pt-4">
                  {isAdmin ? (
                    <>
                      <Link
                        to="/admin"
                        onClick={() => setMobileOpen(false)}
                        className="flex-1 rounded-full bg-leaf-700 px-4 py-2.5 text-center text-sm font-semibold text-white"
                      >
                        Admin Panel
                      </Link>
                      <button
                        onClick={() => {
                          setMobileOpen(false);
                          handleLogout();
                        }}
                        className="flex-1 rounded-full border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600"
                      >
                        Logout
                      </button>
                    </>
                  ) : (
                    <Link
                      to="/login"
                      onClick={() => setMobileOpen(false)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-leaf-600 to-leaf-800 px-4 py-2.5 text-sm font-semibold text-white shadow-soft"
                    >
                      <FiUser /> Sign In
                    </Link>
                  )}
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;
