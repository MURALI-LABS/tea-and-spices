import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import {
  FiHeart,
  FiShoppingCart,
  FiStar,
  FiChevronRight,
  FiRefreshCw,
  FiTruck,
  FiShield,
  FiCheckCircle,
} from "react-icons/fi";

import api, { resolveImageUrl } from "../services/api";
import { addToCart } from "../redux/slices/cartSlice";
import { addToWishlist } from "../redux/slices/wishlistSlice";
import { addToast } from "../redux/slices/uiSlice";
import ProductCard from "../components/product/ProductCard";
import QuantitySelector from "../components/cart/QuantitySelector";
import Spinner from "../components/ui/Spinner";

const productVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const wishlistItems = useSelector((state) => state.wishlist.items);
  const isWishlisted = wishlistItems.some((item) => item.id === Number(id));

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(false);
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);

        // Related products: same category, excluding this one
        const all = await api.get("/products");
        const sameCategory = all.data
          .filter(
            (p) =>
              p.category === res.data.category &&
              p.id !== Number(id)
          )
          .slice(0, 3);
        setRelated(sameCategory);
      } catch (err) {
        console.error("Error fetching product:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <section className="bg-wash flex min-h-[70vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-leaf-700">
          <Spinner size="lg" />
          <p className="font-semibold">Loading product…</p>
        </div>
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="bg-wash flex min-h-[70vh] items-center justify-center px-6">
        <div className="glass max-w-md rounded-3xl p-10 text-center shadow-lift">
          <h1 className="font-display text-3xl font-semibold text-leaf-900">
            Product unavailable
          </h1>
          <p className="mt-3 text-gray-500">
            We couldn't find this product. It may have been
            removed from the store.
          </p>
          <div className="mt-7 flex justify-center gap-3">
            <Link
              to="/products"
              className="rounded-full bg-leaf-700 px-6 py-3 font-semibold text-white transition hover:bg-leaf-800"
            >
              Browse Products
            </Link>
            <button
              onClick={() => window.location.reload()}
              aria-label="Retry"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-leaf-200 text-leaf-700 transition hover:bg-leaf-50"
            >
              <FiRefreshCw />
            </button>
          </div>
        </div>
      </section>
    );
  }

  const rating = product.rating ?? 4.5;

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, quantity }));
    dispatch(
      addToast({
        message: `${quantity} × ${product.name} added to cart`,
        type: "success",
      })
    );
  };

  const handleWishlist = () => {
    dispatch(addToWishlist(product));
    dispatch(
      addToast({
        message: isWishlisted
          ? `${product.name} removed from wishlist`
          : `${product.name} saved to wishlist`,
        type: isWishlisted ? "info" : "success",
      })
    );
  };

  return (
    <section className="bg-wash min-h-screen py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Breadcrumbs */}
        <nav className="mb-10 flex flex-wrap items-center gap-2 text-sm text-gray-500" aria-label="Breadcrumb">
          <Link to="/" className="transition hover:text-leaf-700">
            Home
          </Link>
          <FiChevronRight className="text-gray-300" />
          <Link to="/products" className="transition hover:text-leaf-700">
            Products
          </Link>
          <FiChevronRight className="text-gray-300" />
          <span className="font-semibold text-leaf-700">{product.name}</span>
        </nav>

        <motion.div
          variants={productVariants}
          initial="hidden"
          animate="show"
          className="grid gap-10 lg:grid-cols-2 lg:gap-14"
        >
          {/* Image */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <div className="group relative overflow-hidden rounded-[2rem] border border-leaf-100/70 bg-white shadow-soft">
              <img
                src={resolveImageUrl(product.image)}
                alt={product.name}
                className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute left-5 top-5 rounded-full bg-white/85 px-4 py-1.5 text-xs font-bold text-leaf-700 shadow-sm backdrop-blur-md">
                {product.category}
              </span>
            </div>
          </div>

          {/* Details */}
          <div>
            <h1 className="font-display text-4xl font-semibold leading-tight text-leaf-900 md:text-5xl">
              {product.name}
            </h1>

            <div className="mt-4 flex items-center gap-3">
              <div className="flex items-center gap-1 text-gold-500" aria-label={`Rated ${rating} out of 5`}>
                {[...Array(5)].map((_, index) => (
                  <FiStar
                    key={index}
                    className={
                      index < Math.round(rating) ? "fill-current" : "text-gray-300"
                    }
                  />
                ))}
              </div>
              <span className="font-semibold text-gray-700">{rating.toFixed(1)}</span>
              <span className="flex items-center gap-1 text-sm font-semibold text-leaf-600">
                <FiCheckCircle className="text-leaf-500" /> In Stock
              </span>
            </div>

            <div className="mt-6 flex items-end gap-4">
              <p className="font-display text-5xl font-bold text-leaf-800">
                ₹{product.price}
              </p>
              <p className="pb-1.5 text-sm text-gray-400">
                Inclusive of all taxes
              </p>
            </div>

            <p className="mt-7 border-t border-leaf-100 pt-7 text-base leading-8 text-gray-600">
              {product.description ||
                `Experience premium quality ${product.name.toLowerCase()} sourced from trusted farms. Fresh, aromatic and carefully packed to preserve its natural taste and quality.`}
            </p>

            {/* Trust points */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { icon: <FiCheckCircle />, text: "Freshly packed" },
                { icon: <FiTruck />, text: "Free delivery above ₹999" },
                { icon: <FiShield />, text: "Secure checkout" },
              ].map((point) => (
                <div
                  key={point.text}
                  className="flex items-center gap-2.5 rounded-2xl border border-leaf-100/70 bg-white px-4 py-3 text-sm font-semibold text-gray-700 shadow-soft"
                >
                  <span className="text-lg text-leaf-600">{point.icon}</span>
                  {point.text}
                </div>
              ))}
            </div>

            {/* Quantity + actions */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <QuantitySelector
                quantity={quantity}
                onIncrease={() => setQuantity((q) => q + 1)}
                onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
              />

              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleAddToCart}
                className="btn-shine flex flex-1 items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-leaf-600 to-leaf-800 px-8 py-4 font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
              >
                <FiShoppingCart className="text-xl" />
                Add to Cart · ₹{product.price * quantity}
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleWishlist}
                aria-pressed={isWishlisted}
                aria-label={
                  isWishlisted ? "Remove from wishlist" : "Add to wishlist"
                }
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 text-2xl transition ${
                  isWishlisted
                    ? "border-red-200 bg-red-50 text-red-500"
                    : "border-leaf-200 bg-white text-leaf-700 hover:border-leaf-400"
                }`}
              >
                <FiHeart className={isWishlisted ? "fill-current" : ""} />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-24">
            <div className="mb-8 flex items-end justify-between">
              <h2 className="font-display text-3xl font-semibold text-leaf-900 md:text-4xl">
                You may also like
              </h2>
              <Link
                to="/products"
                className="hidden text-sm font-bold text-leaf-700 transition hover:text-leaf-600 md:block"
              >
                View all →
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductDetails;
