import { motion } from "framer-motion";
import {
  SiSwift,
  SiKotlin,
  SiFlutter,
  SiFirebase,
  SiFigma,
  SiDart,
  SiAndroidstudio,
  SiXcode,
  SiSqlite,
  SiFastlane,
  SiAppstore,
  SiGoogleplay,
} from "react-icons/si";

const skills = [
  {
    name: "Flutter",
    icon: SiFlutter,
    color: "#02569B",
    desc: "Cross-Platform",
    span: "col-span-1 sm:col-span-2",
  },
  {
    name: "Dart",
    icon: SiDart,
    color: "#0175C2",
    desc: "App Logic",
    span: "col-span-1",
  },
  {
    name: "Firebase",
    icon: SiFirebase,
    color: "#FFCA28",
    desc: "Backend & Auth",
    span: "col-span-1",
  },
  {
    name: "Swift",
    icon: SiSwift,
    color: "#F05138",
    desc: "iOS Native",
    span: "col-span-1",
  },
  {
    name: "Kotlin",
    icon: SiKotlin,
    color: "#7F52FF",
    desc: "Android Native",
    span: "col-span-1",
  },
  {
    name: "Android Studio",
    icon: SiAndroidstudio,
    color: "#3DDC84",
    desc: "Android IDE",
    span: "col-span-1",
  },
  {
    name: "Xcode",
    icon: SiXcode,
    color: "#157EFB",
    desc: "iOS IDE",
    span: "col-span-1",
  },
  {
    name: "SQLite",
    icon: SiSqlite,
    color: "#003B57",
    desc: "Local Database",
    span: "col-span-1",
  },
  {
    name: "Fastlane",
    icon: SiFastlane,
    color: "#00F200",
    desc: "CI/CD & Automation",
    span: "col-span-1",
  },
  {
    name: "Figma",
    icon: SiFigma,
    color: "#F24E1E",
    desc: "UI/UX Design",
    span: "col-span-1 sm:col-span-2",
  },
  {
    name: "App Store",
    icon: SiAppstore,
    color: "#0D96F6",
    desc: "iOS Distribution",
    span: "col-span-1 sm:col-span-2",
  },
  {
    name: "Google Play",
    icon: SiGoogleplay,
    color: "#414141",
    desc: "Android Distribution",
    span: "col-span-1 sm:col-span-2",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function TechStack() {
  return (
    <section id="skills" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <span className="inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-medium uppercase tracking-wider text-accent-purple">
            Tech Stack
          </span>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            Tools I <span className="gradient-text">Master</span>
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-gray-400">
            From native iOS and Android to cross-platform frameworks — building
            apps with the right tool for the job.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={cardVariants}
              whileHover={{
                y: -4,
                transition: { duration: 0.25 },
              }}
              className={`gradient-border group relative cursor-default overflow-hidden rounded-2xl border border-white/[0.06] bg-dark-surface/80 p-5 backdrop-blur-md transition-shadow duration-300 hover:shadow-lg hover:shadow-accent-purple/10 ${skill.span}`}
            >
              {/* Ambient glow */}
              <div
                className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${skill.color}10, transparent 70%)`,
                }}
              />

              <div className="relative z-10 flex items-start gap-4">
                <div
                  className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${skill.color}15` }}
                >
                  <skill.icon
                    className="text-xl transition-colors duration-300"
                    style={{ color: skill.color }}
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-white">
                    {skill.name}
                  </h3>
                  <p className="text-xs text-gray-500">{skill.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
