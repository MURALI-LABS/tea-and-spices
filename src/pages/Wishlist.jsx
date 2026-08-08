import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiHeart, FiShoppingCart, FiTrash2, FiArrowLeft } from "react-icons/fi";
import { addToCart } from "../redux/slices/cartSlice";
import { removeFromWishlist } from "../redux/slices/wishlistSlice";
import { addToast } from "../redux/slices/uiSlice";
import { resolveImageUrl } from "../services/api";

const Wishlist = () => {
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.wishlist.items);

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    dispatch(
      addToast({ message: `${item.name} added to cart`, type: "success" })
    );
  };

  const handleRemove = (item) => {
    dispatch(removeFromWishlist(item.id));
    dispatch(
      addToast({ message: `${item.name} removed from wishlist`, type: "info" })
    );
  };

  return (
    <section className="bg-wash min-h-screen py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-10">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-300/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-gold-600">
            Saved For Later
          </span>
          <h1 className="font-display text-4xl font-semibold text-leaf-900 md:text-5xl">
            My Wishlist
          </h1>
          <p className="mt-3 text-gray-500">
            {wishlist.length > 0
              ? `${wishlist.length} item${wishlist.length === 1 ? "" : "s"} saved for later.`
              : "Everything you love, in one place."}
          </p>
        </div>

        {wishlist.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[2rem] border border-leaf-100/70 bg-white px-6 py-20 text-center shadow-soft"
          >
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-red-50 to-cream-100 text-4xl text-red-300">
              <FiHeart />
            </div>
            <h2 className="font-display text-3xl font-semibold text-leaf-900">
              Your wishlist is empty
            </h2>
            <p className="mt-3 text-gray-500">
              Tap the heart on any product to save it here.
            </p>
            <Link
              to="/products"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-leaf-600 to-leaf-800 px-8 py-3.5 font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
            >
              <FiArrowLeft /> Discover Products
            </Link>
          </motion.div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {wishlist.map((item) => {
              const rating = item.rating ?? 4.5;
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="group overflow-hidden rounded-3xl border border-leaf-100/70 bg-white shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
                >
                  <Link to={`/products/${item.id}`} className="relative block overflow-hidden">
                    <div className="aspect-[4/3] overflow-hidden bg-leaf-50">
                      <img
                        src={resolveImageUrl(item.image)}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3.5 py-1.5 text-xs font-bold text-leaf-700 shadow-sm backdrop-blur-md">
                      {item.category}
                    </span>
                  </Link>

                  <div className="p-5">
                    <Link to={`/products/${item.id}`}>
                      <h2 className="text-lg font-bold text-leaf-900 transition-colors hover:text-leaf-600">
                        {item.name}
                      </h2>
                    </Link>
                    <p className="mt-1 text-sm text-gray-400">
                      ★ {rating.toFixed(1)} · Premium quality
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-leaf-100/70 pt-4">
                      <p className="text-2xl font-bold text-leaf-800">
                        ₹{item.price}
                      </p>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleRemove(item)}
                          aria-label={`Remove ${item.name} from wishlist`}
                          className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-100 text-red-500 transition hover:bg-red-50"
                        >
                          <FiTrash2 />
                        </button>
                        <button
                          onClick={() => handleAddToCart(item)}
                          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-leaf-600 to-leaf-800 px-4 py-2.5 text-sm font-bold text-white shadow-soft transition hover:scale-105"
                        >
                          <FiShoppingCart /> Add
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Wishlist;
