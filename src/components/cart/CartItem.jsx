import { Link } from "react-router-dom";
import { FiTrash2 } from "react-icons/fi";
import QuantitySelector from "./QuantitySelector";
import { resolveImageUrl } from "../../services/api";

const CartItem = ({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}) => {
  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-leaf-100/70 bg-white p-5 shadow-soft transition-shadow hover:shadow-lift sm:flex-row sm:items-center sm:p-6">
      {/* Image */}
      <Link
        to={`/products/${item.id}`}
        className="block shrink-0 overflow-hidden rounded-2xl"
      >
        <img
          src={resolveImageUrl(item.image)}
          alt={item.name}
          className="h-24 w-full object-cover transition-transform duration-500 hover:scale-105 sm:w-28"
        />
      </Link>

      {/* Details */}
      <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            to={`/products/${item.id}`}
            className="text-lg font-bold text-leaf-900 transition-colors hover:text-leaf-600"
          >
            {item.name}
          </Link>
          <p className="mt-1 text-sm text-gray-400">
            {item.category} · ₹{item.price} each
          </p>
        </div>

        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <QuantitySelector
            quantity={item.quantity}
            onIncrease={onIncrease}
            onDecrease={onDecrease}
          />

          <div className="text-right">
            <p className="text-xl font-bold text-leaf-800">
              ₹{item.price * item.quantity}
            </p>
          </div>

          <button
            onClick={onRemove}
            aria-label={`Remove ${item.name} from cart`}
            className="flex h-9 w-9 items-center justify-center rounded-full text-gray-400 transition hover:bg-red-50 hover:text-red-600"
          >
            <FiTrash2 />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
