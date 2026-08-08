import { FiSearch, FiX } from "react-icons/fi";

const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="relative w-full">
      <FiSearch className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-xl text-gray-400" />

      <input
        type="text"
        placeholder="Search tea or spices..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        aria-label="Search products"
        className="w-full rounded-2xl border border-leaf-100 bg-white py-4 pl-14 pr-12 text-gray-800 shadow-soft outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-leaf-400 focus:ring-4 focus:ring-leaf-100"
      />

      {search && (
        <button
          onClick={() => setSearch("")}
          aria-label="Clear search"
          className="absolute right-4 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
        >
          <FiX />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
