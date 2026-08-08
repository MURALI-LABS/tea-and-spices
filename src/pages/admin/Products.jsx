import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiEdit2, FiTrash2, FiPlus, FiPackage } from "react-icons/fi";
import api, { resolveImageUrl } from "../../services/api";
import Spinner from "../../components/ui/Spinner";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;

    async function loadInitial() {
      try {
        const res = await api.get("/products");
        if (!cancelled) setProducts(res.data);
      } catch (err) {
        if (!cancelled) console.log(err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadInitial();
    return () => {
      cancelled = true;
    };
  }, []);

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      await api.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-leaf-900">
            Products
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your tea &amp; spice catalogue.
          </p>
        </div>

        <Link
          to="/admin/products/add"
          className="btn-shine inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-leaf-600 to-leaf-800 px-5 py-3 font-bold text-white shadow-soft transition hover:-translate-y-0.5"
        >
          <FiPlus /> Add Product
        </Link>
      </div>

      {loading ? (
        <div className="flex items-center gap-3 text-leaf-700">
          <Spinner /> Loading products…
        </div>
      ) : products.length === 0 ? (
        <div className="rounded-2xl border border-leaf-100 bg-white p-14 text-center">
          <FiPackage className="mx-auto mb-4 text-4xl text-leaf-300" />
          <p className="font-semibold text-gray-600">No products yet</p>
          <p className="mt-1 text-sm text-gray-400">Add your first product to get started.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-leaf-100/70 bg-white shadow-soft">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-sm">
              <thead>
                <tr className="bg-gradient-to-r from-leaf-700 to-leaf-900 text-left text-white">
                  <th className="px-5 py-3.5 font-semibold">Image</th>
                  <th className="px-5 py-3.5 font-semibold">Name</th>
                  <th className="px-5 py-3.5 font-semibold">Category</th>
                  <th className="px-5 py-3.5 font-semibold">Price</th>
                  <th className="px-5 py-3.5 font-semibold">Stock</th>
                  <th className="px-5 py-3.5 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-leaf-100">
                {products.map((product) => (
                  <tr key={product.id} className="transition-colors hover:bg-cream-100/60">
                    <td className="px-5 py-3">
                      <img
                        src={resolveImageUrl(product.image)}
                        alt={product.name}
                        className="h-14 w-14 rounded-xl border border-leaf-100 object-cover"
                      />
                    </td>
                    <td className="px-5 py-3 font-bold text-gray-800">{product.name}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
                          product.category === "Tea"
                            ? "bg-leaf-100 text-leaf-700"
                            : "bg-gold-300/30 text-gold-600"
                        }`}
                      >
                        {product.category}
                      </span>
                    </td>
                    <td className="px-5 py-3 font-semibold text-gray-800">₹{product.price}</td>
                    <td className="px-5 py-3">
                      <span
                        className={
                          product.stock > 20
                            ? "font-semibold text-leaf-600"
                            : product.stock > 0
                            ? "font-semibold text-gold-600"
                            : "font-semibold text-red-500"
                        }
                      >
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex justify-end gap-2">
                        <Link
                          to={`/admin/products/edit/${product.id}`}
                          aria-label={`Edit ${product.name}`}
                          className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition hover:bg-blue-600 hover:text-white"
                        >
                          <FiEdit2 />
                        </Link>
                        <button
                          onClick={() => deleteProduct(product.id)}
                          aria-label={`Delete ${product.name}`}
                          className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-500 transition hover:bg-red-600 hover:text-white"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
