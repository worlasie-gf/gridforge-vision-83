import { motion } from "framer-motion";

const points = [
  "It arrives in a dozen formats and gets cleaned by hand in spreadsheets.",
  "When a number is disputed, nobody can show where it came from.",
  "Teams spend days every month on reports and reconciliation instead of the grid.",
];

const ProblemSection = () => {
  return (
    <section id="problem" className="py-28 px-6 section-light">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          className="text-3xl md:text-5xl font-display font-bold tracking-tight mb-14 text-foreground max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          The data behind energy programs is hard to trust
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {points.map((point, index) => (
            <motion.p
              key={point}
              className="p-8 rounded-2xl border border-border bg-card text-foreground leading-relaxed shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              {point}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
