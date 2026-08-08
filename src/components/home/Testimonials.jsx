import { motion } from "framer-motion";
import testimonials from "../../data/testimonials";
import TestimonialCard from "./TestimonialCard";
import SectionHeading from "../ui/SectionHeading";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

const Testimonials = () => {
  return (
    <section className="bg-cream-50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading
            eyebrow="Loved by Customers"
            title="What Our Customers Say"
            subtitle="Trusted by tea lovers and spice enthusiasts across India."
          />
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-14 grid gap-6 md:grid-cols-3"
        >
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
