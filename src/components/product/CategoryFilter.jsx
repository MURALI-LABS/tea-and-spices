import { motion } from "framer-motion";

const CategoryFilter = ({ categories, selected, setSelected, counts }) => {
  return (
    <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Filter by category">
      {categories.map((category) => {
        const isActive = selected === category;
        return (
          <button
            key={category}
            role="tab"
            aria-selected={isActive}
            onClick={() => setSelected(category)}
            className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300 ${
              isActive
                ? "text-white"
                : "border border-leaf-100 bg-white text-gray-600 hover:border-leaf-300 hover:text-leaf-700"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="category-pill"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-leaf-600 to-leaf-800 shadow-soft"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative z-10">
              {category}
              {counts && counts[category] !== undefined && (
                <span className={`ml-1.5 text-xs ${isActive ? "text-gold-300" : "text-gray-400"}`}>
                  ({counts[category]})
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default CategoryFilter;
