import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiPackage, FiRefreshCw } from "react-icons/fi";

import api from "../services/api";
import ProductCard from "../components/product/ProductCard";
import SearchBar from "../components/product/SearchBar";
import CategoryFilter from "../components/product/CategoryFilter";
import SortDropdown from "../components/product/SortDropdown";

const CATEGORIES = ["All", "Tea", "Spices"];

const ProductSkeleton = () => (
  <div className="animate-pulse overflow-hidden rounded-3xl border border-leaf-100/70 bg-white shadow-soft">
    <div className="aspect-[4/3] bg-leaf-100/70" />
    <div className="space-y-3 p-5">
      <div className="h-4 w-3/4 rounded-full bg-leaf-100" />
      <div className="h-3 w-1/3 rounded-full bg-cream-200" />
      <div className="h-8 w-1/2 rounded-full bg-leaf-100" />
    </div>
  </div>
);

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState("");

  // The URL query (?category=…) is the source of truth for the filter,
  // so the page is shareable/bookmarkable and no state-sync effect is needed.
  const categoryParam = searchParams.get("category");
  const selectedCategory = categoryParam
    ? categoryParam.charAt(0).toUpperCase() + categoryParam.slice(1)
    : "All";

  const handleCategoryChange = (category) => {
    if (category === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category: category.toLowerCase() });
    }
  };

  // Fetch products from backend
  useEffect(() => {
    let cancelled = false;

    async function loadProducts() {
      try {
        const res = await api.get("/products");
        if (!cancelled) setProducts(res.data);
      } catch (err) {
        console.error("Error fetching products:", err);
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadProducts();
    return () => {
      cancelled = true;
    };
  }, []);

  // Counts per category for filter pills
  const counts = useMemo(() => {
    const result = { All: products.length };
    for (const cat of CATEGORIES.slice(1)) {
      result[cat] = products.filter((p) => p.category === cat).length;
    }
    return result;
  }, [products]);

  // Filter + sort
  const visibleProducts = useMemo(() => {
    let list = products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    if (sortBy === "low") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "high") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === "name") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [products, search, selectedCategory, sortBy]);

  const gridVariants = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.07 },
    },
  };

  return (
    <section className="bg-wash min-h-screen py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="mb-10 text-center md:text-left">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-300/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-gold-600">
            Our Collection
          </span>
          <h1 className="font-display text-4xl font-semibold text-leaf-900 md:text-5xl">
            Premium Tea &amp; Spices
          </h1>
          <p className="mt-3 text-gray-500">
            {loading
              ? "Loading our collection..."
              : `${visibleProducts.length} product${
                  visibleProducts.length === 1 ? "" : "s"
                } found — handpicked for freshness and purity.`}
          </p>
        </div>

        {/* Toolbar */}
        <div className="mb-10 space-y-4">
          <SearchBar search={search} setSearch={setSearch} />
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <CategoryFilter
              categories={CATEGORIES}
              selected={selectedCategory}
              setSelected={handleCategoryChange}
              counts={counts}
            />
            <SortDropdown sortBy={sortBy} setSortBy={setSortBy} />
          </div>
        </div>

        {/* Error state */}
        {error && !loading && (
          <div className="rounded-3xl border border-red-100 bg-white p-12 text-center shadow-soft">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-3xl text-red-500">
              <FiPackage />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">
              Couldn't load products
            </h2>
            <p className="mt-2 text-gray-500">
              Please make sure the backend server is running, then try again.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-leaf-700 px-6 py-3 font-semibold text-white transition hover:bg-leaf-800"
            >
              <FiRefreshCw /> Retry
            </button>
          </div>
        )}

        {/* Loading skeletons */}
        {loading && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && visibleProducts.length === 0 && (
          <div className="rounded-3xl border border-leaf-100 bg-white p-14 text-center shadow-soft">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-leaf-50 text-3xl text-leaf-400">
              <FiPackage />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">
              No products found
            </h2>
            <p className="mt-2 text-gray-500">
              Try a different search term or category.
            </p>
            <button
              onClick={() => {
                setSearch("");
                handleCategoryChange("All");
              }}
              className="mt-6 rounded-full bg-leaf-700 px-6 py-3 font-semibold text-white transition hover:bg-leaf-800"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Product grid */}
        {!loading && !error && visibleProducts.length > 0 && (
          <motion.div
            key={`${selectedCategory}-${search}-${sortBy}`}
            variants={gridVariants}
            initial="hidden"
            animate="show"
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence>
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Products;
