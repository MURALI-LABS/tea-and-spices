import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiPackage, FiArrowLeft } from "react-icons/fi";
import api from "../../services/api";
import Spinner from "../../components/ui/Spinner";

const fieldClass =
  "w-full rounded-xl border border-leaf-100 bg-white px-4 py-3 text-gray-800 shadow-soft outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-leaf-400 focus:ring-4 focus:ring-leaf-100";

const AddProduct = () => {
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    category: "Tea",
    price: "",
    image: "",
    description: "",
    stock: "",
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      await api.post("/products", product);
      navigate("/admin/products");
    } catch (err) {
      console.log(err.response?.data || err.message);
      alert("❌ Failed to Add Product");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8 flex items-center gap-4">
        <button
          onClick={() => navigate("/admin/products")}
          aria-label="Back to products"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-leaf-100 bg-white text-leaf-700 transition hover:bg-leaf-50"
        >
          <FiArrowLeft />
        </button>
        <div>
          <h1 className="font-display text-3xl font-semibold text-leaf-900">
            Add Product
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Add a new tea or spice to your catalogue.
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-[2rem] border border-leaf-100/70 bg-white p-8 shadow-soft"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="name" className="mb-2 block text-sm font-semibold text-gray-700">
              Product Name
            </label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="e.g. Darjeeling First Flush"
              value={product.name}
              onChange={handleChange}
              className={fieldClass}
              required
            />
          </div>

          <div>
            <label htmlFor="category" className="mb-2 block text-sm font-semibold text-gray-700">
              Category
            </label>
            <select
              id="category"
              name="category"
              value={product.category}
              onChange={handleChange}
              className={`${fieldClass} cursor-pointer`}
            >
              <option>Tea</option>
              <option>Spices</option>
            </select>
          </div>

          <div>
            <label htmlFor="price" className="mb-2 block text-sm font-semibold text-gray-700">
              Price (₹)
            </label>
            <input
              id="price"
              type="number"
              name="price"
              placeholder="299"
              value={product.price}
              onChange={handleChange}
              className={fieldClass}
              required
            />
          </div>

          <div>
            <label htmlFor="stock" className="mb-2 block text-sm font-semibold text-gray-700">
              Stock
            </label>
            <input
              id="stock"
              type="number"
              name="stock"
              placeholder="50"
              value={product.stock}
              onChange={handleChange}
              className={fieldClass}
              required
            />
          </div>

          <div>
            <label htmlFor="image" className="mb-2 block text-sm font-semibold text-gray-700">
              Image path
            </label>
            <input
              id="image"
              type="text"
              name="image"
              placeholder="/images/products/green-tea.jpg"
              value={product.image}
              onChange={handleChange}
              className={fieldClass}
              required
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="description" className="mb-2 block text-sm font-semibold text-gray-700">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              placeholder="Describe the product, its origin, and tasting notes…"
              value={product.description}
              onChange={handleChange}
              className={`${fieldClass} resize-none`}
              rows="4"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="btn-shine mt-7 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-leaf-600 to-leaf-800 py-4 text-lg font-bold text-white shadow-soft transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:px-10"
        >
          {saving ? (
            <>
              <Spinner light /> Saving…
            </>
          ) : (
            <>
              <FiPackage /> Save Product
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
