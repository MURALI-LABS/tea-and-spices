import { NavLink } from "react-router-dom";
import {
  FiLayout,
  FiPackage,
  FiShoppingCart,
  FiUsers,
  FiSettings,
} from "react-icons/fi";
import { PiLeafFill } from "react-icons/pi";

const links = [
  { to: "/admin", label: "Dashboard", icon: <FiLayout />, end: true },
  { to: "/admin/products", label: "Products", icon: <FiPackage /> },
  { to: "/admin/orders", label: "Orders", icon: <FiShoppingCart /> },
  { to: "/admin/customers", label: "Customers", icon: <FiUsers /> },
  { to: "/admin/settings", label: "Settings", icon: <FiSettings /> },
];

const Sidebar = () => {
  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col bg-gradient-to-b from-leaf-900 to-leaf-950 p-5 text-white">
      <div className="mb-8 flex items-center gap-3 px-2">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-leaf-500 to-leaf-800 text-xl text-gold-400 shadow-lg">
          <PiLeafFill />
        </span>
        <div>
          <h2 className="font-display text-xl font-bold">Leafy Admin</h2>
          <p className="text-[11px] font-medium uppercase tracking-wider text-leaf-300">
            Store Control
          </p>
        </div>
      </div>

      <nav className="flex flex-col gap-1.5" aria-label="Admin">
        {links.map((link) => (
          <NavLink
            key={link.label}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-300 ${
                isActive
                  ? "bg-white/12 text-gold-300 shadow-soft"
                  : "text-leaf-100/80 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            <span className="text-lg">{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto rounded-2xl border border-white/10 bg-white/5 p-4 text-xs leading-5 text-leaf-200/80">
        <p className="font-bold text-gold-400">Leafy v1.0</p>
        <p className="mt-1">Premium Tea &amp; Spices store management.</p>
      </div>
    </aside>
  );
};

export default Sidebar;
