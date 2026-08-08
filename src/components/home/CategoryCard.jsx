import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

const CategoryCard = ({ category }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (category.title === "Premium Tea") {
      navigate("/products?category=tea");
    } else if (category.title === "Authentic Spices") {
      navigate("/products?category=spices");
    } else {
      alert("🚧 Coming Soon!");
    }
  };

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 24 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: "easeOut" },
        },
      }}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") handleClick();
      }}
      className="group relative cursor-pointer overflow-hidden rounded-3xl shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={category.image}
          alt={category.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-leaf-950/85 via-leaf-950/20 to-transparent transition-opacity duration-500" />

        {/* Arrow chip */}
        <div className="absolute right-4 top-4 flex h-11 w-11 translate-y-1 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <FiArrowUpRight className="text-xl" />
        </div>

        {/* Label */}
        <div className="absolute inset-x-0 bottom-0 p-5">
          <h3 className="font-display text-2xl font-semibold text-white">
            {category.title}
          </h3>
          <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-gold-400 opacity-0 transition-all duration-500 group-hover:opacity-100">
            Explore collection
            <FiArrowUpRight />
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default CategoryCard;
