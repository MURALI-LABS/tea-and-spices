import { Link } from "react-router-dom";
import { FiSearch, FiHeart, FiShoppingCart, FiUser } from "react-icons/fi";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link to="/" className="text-3xl font-bold text-green-800">
          🍃 Leafy
        </Link>

        {/* Menu */}
        <div className="hidden md:flex gap-8 font-medium text-gray-700">
          <Link to="/">Home</Link>
          <Link to="/products">Tea</Link>
          <Link to="/products">Spices</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-5 text-2xl text-gray-700">

          <button>
            <FiSearch />
          </button>

          <button>
            <FiHeart />
          </button>

          <button>
            <FiShoppingCart />
          </button>

          <button>
            <FiUser />
          </button>

        </div>

      </nav>
    </header>
  );
};

export default Navbar;