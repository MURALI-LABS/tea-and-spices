import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { addToWishlist } from "../../redux/slices/wishlistSlice";
import { addToCart } from "../../redux/slices/cartSlice";
import { addToast } from "../../redux/slices/uiSlice";
import { resolveImageUrl } from "../../services/api";
import { FiHeart, FiShoppingCart, FiStar } from "react-icons/fi";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const rating = product.rating ?? 4.5;
  const isWishlisted = wishlistItems.some(
    (item) => item.id === product.id
  );

  const handleAddToCart = (e) => {
    e.preventDefault();
    dispatch(addToCart(product));
    dispatch(
      addToast({ message: `${product.name} added to cart`, type: "success" })
    );
  };

  const handleWishlist = (e) => {
    e.preventDefault();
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
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 24 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: "easeOut" },
        },
      }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-leaf-100/70 bg-white shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
    >
      {/* Image */}
      <Link
        to={`/products/${product.id}`}
        className="relative block overflow-hidden"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-leaf-50">
          <img
            src={resolveImageUrl(product.image)}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-leaf-950/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </div>

        {/* Category chip */}
        <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3.5 py-1.5 text-xs font-bold text-leaf-700 shadow-sm backdrop-blur-md">
          {product.category}
        </span>
      </Link>

      {/* Wishlist */}
      <motion.button
        whileTap={{ scale: 0.8 }}
        onClick={handleWishlist}
        aria-label={
          isWishlisted
            ? `Remove ${product.name} from wishlist`
            : `Add ${product.name} to wishlist`
        }
        aria-pressed={isWishlisted}
        className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full shadow-sm backdrop-blur-md transition-colors ${
          isWishlisted
            ? "bg-red-500 text-white"
            : "bg-white/85 text-gray-600 hover:bg-red-500 hover:text-white"
        }`}
      >
        <FiHeart className={isWishlisted ? "fill-current" : ""} />
      </motion.button>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <Link to={`/products/${product.id}`}>
          <h3 className="text-lg font-bold leading-snug text-leaf-900 transition-colors group-hover:text-leaf-600">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div
          className="mt-2 flex items-center gap-1"
          aria-label={`Rated ${rating} out of 5`}
        >
          {[...Array(5)].map((_, index) => (
            <FiStar
              key={index}
              className={
                index < Math.round(rating)
                  ? "text-gold-500 fill-current"
                  : "text-gray-300"
              }
            />
          ))}
          <span className="ml-1.5 text-xs font-semibold text-gray-400">
            {rating.toFixed(1)}
          </span>
        </div>

        {/* Price + add */}
        <div className="mt-4 flex items-center justify-between border-t border-leaf-100/70 pt-4">
          <div>
            <p className="text-2xl font-bold text-leaf-800">
              ₹{product.price}
            </p>
            <p className="text-[11px] font-medium text-gray-400">
              Inclusive of all taxes
            </p>
          </div>

          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={handleAddToCart}
            aria-label={`Add ${product.name} to cart`}
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-leaf-600 to-leaf-800 text-xl text-white shadow-soft transition-all duration-300 hover:scale-105 hover:shadow-lift"
          >
            <FiShoppingCart />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
