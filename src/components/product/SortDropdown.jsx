import { FiChevronDown } from "react-icons/fi";

const SortDropdown = ({ sortBy, setSortBy }) => {
  return (
    <div className="relative">
      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        aria-label="Sort products"
        className="w-full cursor-pointer appearance-none rounded-2xl border border-leaf-100 bg-white py-3.5 pl-5 pr-12 text-sm font-semibold text-gray-700 shadow-soft outline-none transition-all duration-300 focus:border-leaf-400 focus:ring-4 focus:ring-leaf-100 md:w-auto"
      >
        <option value="">Sort: Featured</option>
        <option value="low">Price: Low → High</option>
        <option value="high">Price: High → Low</option>
        <option value="name">Name (A–Z)</option>
      </select>
      <FiChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-lg text-gray-400" />
    </div>
  );
};

export default SortDropdown;
