import { motion } from "framer-motion";
import { HiOutlineMail } from "react-icons/hi";
import { FaGithub, FaLinkedinIn, FaDribbble } from "react-icons/fa";

const socials = [
  { icon: FaGithub, href: "https://github.com", label: "GitHub" },
  { icon: FaLinkedinIn, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: FaDribbble, href: "https://dribbble.com", label: "Dribbble" },
  { icon: HiOutlineMail, href: "mailto:mohsen@example.com", label: "Email" },
];

export default function Footer() {
  return (
    <footer id="contact" className="relative border-t border-white/5 px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center gap-8"
        >
          {/* CTA */}
          <h3 className="text-2xl font-bold text-white sm:text-3xl text-center">
            Let's Build Something{" "}
            <span className="gradient-text">Amazing</span>
          </h3>
          <p className="max-w-md text-center text-sm text-gray-400">
            Got a mobile app idea? I'd love to hear about it. Let's turn your
            vision into a reality.
          </p>
          <a
            href="mailto:mohsen@example.com"
            className="btn-glow rounded-full bg-gradient-to-r from-accent-purple to-accent-cyan px-8 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
          >
            Start a Conversation
          </a>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.06] bg-white/5 text-gray-400 transition-all duration-300 hover:border-accent-purple/30 hover:bg-white/10 hover:text-white hover:shadow-lg hover:shadow-accent-purple/10"
              >
                <s.icon className="text-lg" />
              </a>
            ))}
          </div>

          {/* Bottom Bar */}
          <div className="mt-4 flex w-full flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
            <p className="text-xs text-gray-500">
              © {new Date().getFullYear()} Mohsen. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#home" className="text-xs text-gray-500 transition-colors hover:text-gray-300">
                Home
              </a>
              <a href="#skills" className="text-xs text-gray-500 transition-colors hover:text-gray-300">
                Skills
              </a>
              <a href="#projects" className="text-xs text-gray-500 transition-colors hover:text-gray-300">
                Projects
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
