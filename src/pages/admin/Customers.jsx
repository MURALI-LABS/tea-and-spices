import { useEffect, useState } from "react";
import { FiTrash2, FiUsers } from "react-icons/fi";
import api from "../../services/api";
import Spinner from "../../components/ui/Spinner";

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCustomers = async () => {
    try {
      const res = await api.get("/customers");
      setCustomers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;

    async function loadInitial() {
      try {
        const res = await api.get("/customers");
        if (!cancelled) setCustomers(res.data);
      } catch (err) {
        if (!cancelled) console.error(err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadInitial();
    return () => {
      cancelled = true;
    };
  }, []);

  const deleteCustomer = async (id) => {
    if (!window.confirm("Delete this customer?")) return;

    try {
      await api.delete(`/customers/${id}`);
      fetchCustomers();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-semibold text-leaf-900">
          Customers
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Everyone who has registered on the store.
        </p>
      </div>

      {loading ? (
        <div className="flex items-center gap-3 text-leaf-700">
          <Spinner /> Loading customers…
        </div>
      ) : customers.length === 0 ? (
        <div className="rounded-2xl border border-leaf-100 bg-white p-14 text-center">
          <FiUsers className="mx-auto mb-4 text-4xl text-leaf-300" />
          <p className="font-semibold text-gray-600">No customers yet</p>
          <p className="mt-1 text-sm text-gray-400">
            Registrations from the storefront will appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-leaf-100/70 bg-white shadow-soft">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="bg-gradient-to-r from-leaf-700 to-leaf-900 text-left text-white">
                  <th className="px-5 py-3.5 font-semibold">ID</th>
                  <th className="px-5 py-3.5 font-semibold">Name</th>
                  <th className="px-5 py-3.5 font-semibold">Email</th>
                  <th className="px-5 py-3.5 font-semibold">Role</th>
                  <th className="px-5 py-3.5 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-leaf-100">
                {customers.map((customer) => (
                  <tr key={customer.id} className="transition-colors hover:bg-cream-100/60">
                    <td className="px-5 py-3 font-bold text-gray-800">{customer.id}</td>
                    <td className="px-5 py-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-leaf-500 to-leaf-700 text-xs font-bold text-white">
                        {customer.name?.charAt(0).toUpperCase()}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-gray-600">{customer.email}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
                          customer.role === "admin"
                            ? "bg-gold-300/30 text-gold-600"
                            : "bg-leaf-100 text-leaf-700"
                        }`}
                      >
                        {customer.role}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex justify-end">
                        <button
                          onClick={() => deleteCustomer(customer.id)}
                          aria-label={`Delete customer ${customer.name}`}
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

export default Customers;
