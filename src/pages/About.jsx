import { motion } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";
import { PiLeafFill } from "react-icons/pi";
import heroImage from "../assets/images/hero.jpg";

const values = [
  {
    title: "Farm to Cup",
    text: "We partner directly with trusted growers, cutting out middlemen so you get fresher tea and spices at honest prices.",
  },
  {
    title: "Quality First",
    text: "Every batch is handpicked, quality checked, and packed in small quantities to lock in aroma and flavour.",
  },
  {
    title: "Rooted in Tradition",
    text: "Our blends honour centuries-old Indian tea and spice traditions while staying true to modern standards.",
  },
  {
    title: "Kind to the Planet",
    text: "Minimal, recyclable packaging and responsible sourcing — good for your kitchen and the earth.",
  },
];

const stats = [
  { value: "2018", label: "Founded" },
  { value: "50+", label: "Products" },
  { value: "10k+", label: "Customers" },
  { value: "4.8★", label: "Rating" },
];

const About = () => {
  return (
    <div className="bg-cream-50">
      {/* Hero */}
      <section className="relative overflow-hidden bg-leaf-950 py-24 md:py-32">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-leaf-950/80 to-leaf-900/60" />

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold-300"
          >
            <PiLeafFill /> Our Story
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display mt-6 text-5xl font-semibold leading-tight text-white md:text-6xl"
          >
            About <span className="text-gradient">Leafy</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-9 text-gray-200"
          >
            Leafy is a premium tea and spices store dedicated to
            delivering authentic, farm-fresh products. We bring the
            finest teas and spices from trusted growers directly to
            your home — with quality, freshness, and exceptional
            customer satisfaction at the heart of everything we do.
          </motion.p>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto -mt-10 max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass grid grid-cols-2 gap-6 rounded-[2rem] p-8 shadow-lift md:grid-cols-4 md:p-10"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-4xl font-bold text-leaf-800">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-gray-500">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-300/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-gold-600">
            What We Stand For
          </span>
          <h2 className="font-display text-4xl font-semibold text-leaf-900 md:text-5xl">
            Our Promise to You
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group rounded-3xl border border-leaf-100/80 bg-white p-8 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-leaf-500 to-leaf-700 text-white shadow-soft transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                <FiCheckCircle className="text-xl" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-leaf-900">
                {value.title}
              </h3>
              <p className="mt-3 leading-7 text-gray-500">{value.text}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
