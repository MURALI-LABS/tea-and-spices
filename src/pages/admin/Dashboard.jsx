import { useEffect, useState } from "react";
import {
  FaBoxOpen,
  FaShoppingCart,
  FaUsers,
  FaRupeeSign,
} from "react-icons/fa";
import api from "../../services/api";
import StatCard from "../../components/admin/StatCard";
import Spinner from "../../components/ui/Spinner";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    api
      .get("/dashboard")
      .then((res) => setStats(res.data))
      .catch((err) => {
        console.error(err);
        setError(true);
      });
  }, []);

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-semibold text-leaf-900">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          A quick overview of your store's performance.
        </p>
      </div>

      {error && (
        <div className="rounded-2xl border border-red-100 bg-red-50 p-6 text-red-600">
          Couldn't load dashboard stats. Is the backend running?
        </div>
      )}

      {!stats && !error && (
        <div className="flex items-center gap-3 text-leaf-700">
          <Spinner /> Loading stats…
        </div>
      )}

      {stats && (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Products"
            value={stats.products}
            icon={<FaBoxOpen size={26} />}
            gradient="from-leaf-500 to-leaf-700"
          />
          <StatCard
            title="Orders"
            value={stats.orders}
            icon={<FaShoppingCart size={26} />}
            gradient="from-gold-400 to-gold-600"
          />
          <StatCard
            title="Customers"
            value={stats.customers}
            icon={<FaUsers size={26} />}
            gradient="from-leaf-400 to-leaf-600"
          />
          <StatCard
            title="Revenue"
            value={`₹${stats.revenue}`}
            icon={<FaRupeeSign size={26} />}
            gradient="from-leaf-700 to-leaf-900"
          />
        </div>
      )}
    </div>
  );
}
