import { motion } from "framer-motion";
import { HiArrowDown, HiOutlineMail } from "react-icons/hi";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20"
    >
      {/* Floating Orbs */}
      <div className="floating-orb purple absolute -top-20 -left-32 h-[400px] w-[400px]" />
      <div
        className="floating-orb cyan absolute -right-24 bottom-10 h-[350px] w-[350px]"
        style={{ animationDelay: "3s" }}
      />
      <div
        className="floating-orb purple absolute left-1/2 top-1/3 h-[200px] w-[200px]"
        style={{ animationDelay: "5s" }}
      />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col-reverse items-center gap-12 lg:flex-row lg:gap-16">
        {/* Text Block */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex-1 text-center lg:text-left"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-gray-400 backdrop-blur-sm"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Available for freelance projects
          </motion.div>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Crafting{" "}
            <span className="gradient-text">Mobile Experiences</span>{" "}
            That Users Love
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-gray-400 sm:text-lg mx-auto lg:mx-0">
            I'm Mohsen — a mobile app developer who transforms ideas into
            pixel-perfect, blazing-fast iOS & Android applications with clean
            code and stunning UI.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
            <a
              href="#projects"
              className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-purple to-accent-cyan px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-accent-purple/25 transition-all hover:scale-105 hover:shadow-accent-purple/40"
            >
              View My Work
              <HiArrowDown className="transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="mailto:mohsen@example.com"
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-7 py-3 text-sm font-medium text-gray-300 backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/10 hover:text-white"
            >
              <HiOutlineMail className="text-lg" />
              Get In Touch
            </a>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-12 flex items-center justify-center gap-8 lg:justify-start"
          >
            {[
              { value: "5+", label: "Years Exp." },
              { value: "30+", label: "Apps Built" },
              { value: "50+", label: "Happy Clients" },
            ].map((stat) => (
              <div key={stat.label} className="text-center lg:text-left">
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-gray-500">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Phone Frame */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden lg:flex flex-shrink-0 items-center justify-center"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="phone-frame"
          >
            <div className="phone-screen-content">
              <div className="bar" />
              <div className="bar" />
              <div className="bar" />
              <div className="bar" />
              <div className="bar-block" />
              <div className="bar-row">
                <div className="bar-pill" />
                <div className="bar-pill" />
              </div>
              <div className="bar-block" />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[10px] font-medium uppercase tracking-widest text-gray-500">
            Scroll
          </span>
          <div className="h-6 w-[2px] rounded-full bg-gradient-to-b from-accent-purple/60 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
