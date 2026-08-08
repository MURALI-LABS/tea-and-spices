import { motion } from "framer-motion";
import {
  FiTruck,
  FiShield,
  FiAward,
} from "react-icons/fi";
import { PiLeafFill } from "react-icons/pi";
import SectionHeading from "../ui/SectionHeading";

const features = [
  {
    icon: <PiLeafFill size={26} />,
    title: "100% Natural",
    description:
      "Carefully selected tea leaves and spices sourced directly from trusted farms.",
    gradient: "from-leaf-500 to-leaf-700",
  },
  {
    icon: <FiAward size={26} />,
    title: "Premium Quality",
    description:
      "Every product is handpicked and quality checked before it reaches your door.",
    gradient: "from-gold-400 to-gold-600",
  },
  {
    icon: <FiTruck size={26} />,
    title: "Fast Delivery",
    description:
      "Quick and secure delivery across India with reliable, trackable shipping.",
    gradient: "from-leaf-400 to-leaf-600",
  },
  {
    icon: <FiShield size={26} />,
    title: "Secure Shopping",
    description:
      "Safe checkout, secure payments and a support team that actually cares.",
    gradient: "from-leaf-700 to-leaf-900",
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const WhyChooseUs = () => {
  return (
    <section className="bg-wash py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading
            eyebrow="Why Leafy"
            title="Why Choose Leafy?"
            subtitle="We deliver freshness, purity and tradition in every single order."
          />
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {features.map((item) => (
            <motion.div
              key={item.title}
              variants={{
                hidden: { opacity: 0, y: 24 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, ease: "easeOut" },
                },
              }}
              className="group rounded-3xl border border-leaf-100/80 bg-white p-8 shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-lift"
            >
              <div
                className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-soft transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${item.gradient}`}
              >
                {item.icon}
              </div>

              <h3 className="text-xl font-bold text-leaf-900">
                {item.title}
              </h3>

              <p className="mt-3 leading-7 text-gray-500">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
