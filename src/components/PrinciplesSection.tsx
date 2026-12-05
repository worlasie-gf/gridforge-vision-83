import { motion } from "framer-motion";

const principles = [
  {
    title: "Traceable",
    body: "Every number traces back to the file it came from.",
  },
  {
    title: "Rules decide",
    body: "Fixed, published rules make every call. AI only reads, sorts and drafts.",
  },
  {
    title: "People approve",
    body: "Nothing goes out until a person approves it.",
  },
  {
    title: "AI optional",
    body: "Every AI feature can be switched off and the work still runs.",
  },
];

const PrinciplesSection = () => {
  return (
    <section id="principles" className="py-28 px-6 section-light">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          className="text-3xl md:text-5xl font-display font-bold tracking-tight mb-14 text-foreground max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          The same principles in everything we build
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {principles.map((item, index) => (
            <motion.div
              key={item.title}
              className="p-6 rounded-2xl border border-border bg-card shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <h3 className="text-lg font-display font-bold mb-2 text-foreground">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.body}
              </p>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-sm text-muted-foreground leading-relaxed">
          Projects never change how verification works: the platform applies the same rules to every party.
        </p>
      </div>
    </section>
  );
};

export default PrinciplesSection;