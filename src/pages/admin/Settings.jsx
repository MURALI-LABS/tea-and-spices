import {
  FiShoppingBag,
  FiUser,
  FiCpu,
  FiTag,
} from "react-icons/fi";

const cards = [
  {
    title: "Store Information",
    icon: <FiShoppingBag />,
    gradient: "from-leaf-500 to-leaf-700",
    rows: [
      { label: "Store", value: "Leafy" },
      { label: "Email", value: "leafy@gmail.com" },
      { label: "Phone", value: "+91 9876543210" },
      { label: "Location", value: "Chennai" },
    ],
  },
  {
    title: "Admin Account",
    icon: <FiUser />,
    gradient: "from-gold-400 to-gold-600",
    rows: [
      { label: "Admin", value: "admin@leafy.com" },
      { label: "Role", value: "Administrator" },
      { label: "Access", value: "Full Access" },
    ],
  },
  {
    title: "System",
    icon: <FiCpu />,
    gradient: "from-leaf-400 to-leaf-600",
    rows: [
      { label: "Frontend", value: "React + Vite" },
      { label: "Backend", value: "Express.js" },
      { label: "Database", value: "SQLite" },
      { label: "API", value: "REST API" },
    ],
  },
  {
    title: "Version",
    icon: <FiTag />,
    gradient: "from-leaf-700 to-leaf-900",
    rows: [
      { label: "Product", value: "Leafy Tea & Spices" },
      { label: "Version", value: "1.0.0" },
      { label: "Year", value: "© 2026" },
    ],
  },
];

const Settings = () => {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-semibold text-leaf-900">
          Settings
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Store configuration and system information.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {cards.map((card) => (
          <div
            key={card.title}
            className="rounded-2xl border border-leaf-100/70 bg-white p-7 shadow-soft transition-shadow hover:shadow-lift"
          >
            <div className="mb-5 flex items-center gap-3">
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br text-lg text-white shadow-soft ${card.gradient}`}
              >
                {card.icon}
              </span>
              <h2 className="font-display text-xl font-semibold text-leaf-900">
                {card.title}
              </h2>
            </div>

            <dl className="space-y-3">
              {card.rows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between border-b border-leaf-100/60 pb-2.5 text-sm last:border-0 last:pb-0"
                >
                  <dt className="font-semibold text-gray-400">{row.label}</dt>
                  <dd className="font-bold text-gray-800">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Settings;
