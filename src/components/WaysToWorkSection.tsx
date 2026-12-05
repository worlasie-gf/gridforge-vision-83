import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const paths = [
  {
    title: "Platform",
    label: "Ongoing",
    body: "For utility and aggregator programs. GridForge independently checks what was delivered against what was agreed, every 15 minutes, and keeps a record that shows if anything is changed later.",
    linkLabel: "How it works",
    to: "/how-it-works",
  },
  {
    title: "Projects",
    label: "Fixed scope",
    body: "For one workflow that eats your team's time. We automate reports, data intake and reconciliation, delivered in weeks, and leave your data ready for the platform.",
    linkLabel: "See projects",
    to: "/projects",
  },
];

const WaysToWorkSection = () => {
  return (
    <section id="platform" className="py-28 px-6 bg-background">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          className="text-3xl md:text-5xl font-display font-bold tracking-tight mb-14 text-foreground max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Two ways to work with us
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {paths.map((item, index) => (
            <motion.div
              key={item.title}
              className="flex flex-col justify-between p-8 rounded-2xl border border-border bg-card hover:border-primary/40 transition-colors shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <h3 className="text-2xl font-display font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-muted text-primary text-xs font-medium tracking-wide">
                    {item.label}
                  </span>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {item.body}
                </p>
              </div>

              <div>
                <Link
                  to={item.to}
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:opacity-80 transition-opacity rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                >
                  {item.linkLabel}
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-sm text-muted-foreground leading-relaxed">
          Same engine underneath: every project leaves your data in the form the platform runs on, so you can add it later without starting over.
        </p>
      </div>
    </section>
  );
};

export default WaysToWorkSection;