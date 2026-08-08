import { FiBell } from "react-icons/fi";

const Navbar = () => {
  return (
    <div className="flex items-center justify-between border-b border-leaf-100/70 bg-white/80 px-6 py-4 backdrop-blur-md">
      <h2 className="font-display text-xl font-semibold text-leaf-900">
        Leafy Admin Panel
      </h2>

      <div className="flex items-center gap-3">
        <button
          aria-label="Notifications"
          className="relative flex h-10 w-10 items-center justify-center rounded-full border border-leaf-100 bg-white text-lg text-gray-500 transition hover:text-leaf-700"
        >
          <FiBell />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-gold-500" />
        </button>
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-leaf-500 to-leaf-700 text-sm font-bold text-white">
          A
        </span>
      </div>
    </div>
  );
};

export default Navbar;
