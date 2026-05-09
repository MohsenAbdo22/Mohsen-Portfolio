import { motion } from "framer-motion";
import { HiOutlineExternalLink, HiOutlineCode } from "react-icons/hi";

const projects = [
  {
    title: "FitPulse",
    description:
      "A health & fitness tracking app with real-time workout logging, step counting, heart-rate monitoring, and personalized meal plans powered by AI.",
    tags: ["Flutter", "Dart", "Firebase", "AI/ML"],
    color: "#7C3AED",
  },
  {
    title: "PayFlow",
    description:
      "A sleek fintech wallet app supporting peer-to-peer payments, QR scanning, transaction history, and biometric authentication for secure checkout.",
    tags: ["Swift", "UIKit", "Stripe", "CoreData"],
    color: "#06B6D4",
  },
  {
    title: "Nomadly",
    description:
      "A social travel companion app featuring interactive maps, trip planning, photo journals, and community-driven destination reviews.",
    tags: ["Kotlin", "Jetpack Compose", "Maps API", "Room"],
    color: "#10B981",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <span className="inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-medium uppercase tracking-wider text-accent-cyan">
            Portfolio
          </span>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-gray-400">
            A selection of apps I've designed and developed from concept to launch across multiple platforms.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project) => (
            <motion.article
              key={project.title}
              variants={cardVariants}
              whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
              className="gradient-border group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-dark-surface/80 backdrop-blur-md transition-shadow duration-400"
              style={{ boxShadow: "0 0 0 rgba(0,0,0,0)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 40px ${project.color}20, 0 0 80px ${project.color}10`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "0 0 0 rgba(0,0,0,0)";
              }}
            >
              <div
                className="relative h-48 w-full overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${project.color}20, ${project.color}08)` }}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6">
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-2xl"
                    style={{ backgroundColor: `${project.color}25` }}
                  >
                    <HiOutlineCode className="text-2xl" style={{ color: project.color }} />
                  </div>
                  <div className="flex gap-2">
                    <div className="h-2 w-16 rounded-full" style={{ backgroundColor: `${project.color}30` }} />
                    <div className="h-2 w-10 rounded-full" style={{ backgroundColor: `${project.color}18` }} />
                  </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center bg-dark-bg/60 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <span className="flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-sm font-medium text-white backdrop-blur-md">
                    <HiOutlineExternalLink />
                    View Details
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold text-white">{project.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-400">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/[0.06] bg-white/5 px-3 py-1 text-[11px] font-medium text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
