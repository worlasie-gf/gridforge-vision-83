import { motion } from "framer-motion";
import { ClipboardCheck, Database, FileCheck, Files } from "lucide-react";

const automations = [
  {
    title: "Reporting obligations",
    body: "Regulatory and program reports drafted from your verified data, ready for a person to review and sign.",
    icon: FileCheck,
  },
  {
    title: "Data intake and cleanup",
    body: "Spreadsheets, meter files and vendor exports turned into one consistent, labeled record.",
    icon: Database,
  },
  {
    title: "Contract and performance tracking",
    body: "Checks that batteries, solar contracts and partners delivered what was agreed.",
    icon: ClipboardCheck,
  },
  {
    title: "Document-heavy workflows",
    body: "Onboarding, interconnection and settlement paperwork read and sorted automatically, with a person approving anything that goes out.",
    icon: Files,
  },
];

const steps = [
  {
    number: "1",
    title: "Find the bottleneck",
    body: "A short working session to pick one workflow that costs your team real hours.",
  },
  {
    number: "2",
    title: "Build it small",
    body: "A fixed-scope project, delivered in weeks.",
  },
  {
    number: "3",
    title: "Put it in production",
    body: "Deployed in your environment or a dedicated one we run, with access controls, monitoring and an audit trail.",
  },
  {
    number: "4",
    title: "Hand over or keep running",
    body: "Your team owns it, or we operate it.",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 md:py-24 px-6 bg-background">
      <div className="max-w-5xl mx-auto">
        <motion.h1
          className="text-3xl md:text-5xl font-display font-bold tracking-tight mb-6 text-foreground max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Projects
        </motion.h1>
        <motion.p
          className="text-lg text-muted-foreground max-w-3xl mb-14 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Fixed-scope automation for the reporting, reconciliation and data-handling work that slows energy teams down.
        </motion.p>

        <p className="text-sm font-medium text-primary mb-6 tracking-wide uppercase">
          What we automate
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {automations.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                className="p-8 rounded-2xl border border-border bg-card hover:border-primary/40 transition-colors shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <div className="w-11 h-11 rounded-xl bg-muted flex items-center justify-center text-primary mb-5" aria-hidden="true">
                  <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="text-xl font-display font-semibold mb-3 text-foreground">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.body}
                </p>
              </motion.div>
            );
          })}
        </div>

        <p className="text-sm font-medium text-primary mb-6 tracking-wide uppercase">
          How a project runs
        </p>
        <ol className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.li
              key={step.number}
              className="p-6 rounded-2xl border border-border bg-card shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-display font-semibold text-primary mb-4">
                {step.number}
              </span>
              <h3 className="text-lg font-display font-semibold mb-2 text-foreground">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.body}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ProjectsSection;