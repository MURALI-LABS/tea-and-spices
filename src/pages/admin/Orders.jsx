import { useEffect, useState } from "react";
import { FiTrash2, FiShoppingCart } from "react-icons/fi";
import api from "../../services/api";
import Spinner from "../../components/ui/Spinner";

const statusStyles = {
  Pending: "bg-gold-300/30 text-gold-600",
  Processing: "bg-blue-50 text-blue-600",
  Shipped: "bg-purple-50 text-purple-600",
  Delivered: "bg-leaf-100 text-leaf-700",
  Cancelled: "bg-red-50 text-red-500",
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await api.get("/orders");
      setOrders(res.data);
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
        const res = await api.get("/orders");
        if (!cancelled) setOrders(res.data);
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

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}`, { status });
      fetchOrders();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteOrder = async (id) => {
    if (!window.confirm("Delete this order?")) return;

    try {
      await api.delete(`/orders/${id}`);
      fetchOrders();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-semibold text-leaf-900">
          Orders
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Track and update customer orders.
        </p>
      </div>

      {loading ? (
        <div className="flex items-center gap-3 text-leaf-700">
          <Spinner /> Loading orders…
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-2xl border border-leaf-100 bg-white p-14 text-center">
          <FiShoppingCart className="mx-auto mb-4 text-4xl text-leaf-300" />
          <p className="font-semibold text-gray-600">No orders found</p>
          <p className="mt-1 text-sm text-gray-400">
            Orders placed on the storefront will appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-leaf-100/70 bg-white shadow-soft">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-sm">
              <thead>
                <tr className="bg-gradient-to-r from-leaf-700 to-leaf-900 text-left text-white">
                  <th className="px-5 py-3.5 font-semibold">ID</th>
                  <th className="px-5 py-3.5 font-semibold">User</th>
                  <th className="px-5 py-3.5 font-semibold">Total</th>
                  <th className="px-5 py-3.5 font-semibold">Status</th>
                  <th className="px-5 py-3.5 font-semibold">Date</th>
                  <th className="px-5 py-3.5 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-leaf-100">
                {orders.map((order) => (
                  <tr key={order.id} className="transition-colors hover:bg-cream-100/60">
                    <td className="px-5 py-3 font-bold text-gray-800">#{order.id}</td>
                    <td className="px-5 py-3 text-gray-600">{order.user_id}</td>
                    <td className="px-5 py-3 font-semibold text-gray-800">₹{order.total}</td>
                    <td className="px-5 py-3">
                      <select
                        value={order.status}
                        onChange={(e) => updateStatus(order.id, e.target.value)}
                        className={`cursor-pointer appearance-none rounded-full px-3 py-1.5 text-xs font-bold outline-none ${statusStyles[order.status] || "bg-gray-100 text-gray-600"}`}
                        aria-label={`Status for order ${order.id}`}
                      >
                        <option>Pending</option>
                        <option>Processing</option>
                        <option>Shipped</option>
                        <option>Delivered</option>
                        <option>Cancelled</option>
                      </select>
                    </td>
                    <td className="px-5 py-3 text-xs text-gray-500">
                      {order.created_at}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex justify-end">
                        <button
                          onClick={() => deleteOrder(order.id)}
                          aria-label={`Delete order ${order.id}`}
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

export default Orders;
