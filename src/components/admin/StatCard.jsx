const StatCard = ({ title, value, icon, gradient = "from-leaf-500 to-leaf-700" }) => {
  return (
    <div className="group rounded-2xl border border-leaf-100/70 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-gray-400">
            {title}
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-leaf-900">
            {value}
          </h2>
        </div>
        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-soft transition-transform duration-300 group-hover:scale-110 ${gradient}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
