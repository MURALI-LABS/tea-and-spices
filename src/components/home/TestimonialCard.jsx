import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";
import { FaQuoteLeft } from "react-icons/fa6";

const TestimonialCard = ({ testimonial }) => {
  const initials = testimonial.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2);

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
      className="relative flex flex-col rounded-3xl border border-leaf-100/80 bg-white p-8 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
    >
      <FaQuoteLeft className="absolute right-7 top-7 text-4xl text-gold-300/40" />

      <div className="mb-4 flex gap-1 text-gold-500" aria-label={`${testimonial.rating} out of 5 stars`}>
        {[...Array(testimonial.rating)].map((_, index) => (
          <FiStar key={index} className="fill-current" />
        ))}
      </div>

      <p className="flex-1 leading-7 text-gray-600">
        "{testimonial.review}"
      </p>

      <div className="mt-6 flex items-center gap-4 border-t border-leaf-100 pt-6">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-leaf-500 to-leaf-800 font-display text-lg font-bold text-white shadow-soft">
          {initials}
        </span>
        <div>
          <h4 className="font-bold text-leaf-900">{testimonial.name}</h4>
          <p className="text-sm text-gray-500">{testimonial.city}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;
