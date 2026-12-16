import { Download, Star } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import {
  SiExpress,
  SiMongodb,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";
import { TypeAnimation } from "react-type-animation";
import image from "../assets/image2.webp";
import { CONTACT } from "../data/site";

const Hero = ({ darkMode }) => {
  const reduceMotion = useReducedMotion();
  const theme = darkMode
    ? { textPrimary: "text-white", textSecondary: "text-gray-300", bg: "bg-gray-900" }
    : { textPrimary: "text-gray-900", textSecondary: "text-gray-700", bg: "bg-white" };

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <section id="home" className={`flex min-h-screen items-center scroll-mt-24 ${theme.bg}`}>
      <div className="mx-auto w-full max-w-7xl px-6 py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className={`mb-2 text-xl ${theme.textSecondary}`}>Hi, I&apos;m</p>

            <h1 className={`mb-4 text-4xl font-bold md:text-6xl ${theme.textPrimary}`}>
              {CONTACT.name}
            </h1>

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2">
              <Star className="h-4 w-4 text-orange-500" aria-hidden="true" />
              <span className={`text-sm ${theme.textSecondary}`}>
                {reduceMotion ? (
                  "MERN Stack Developer"
                ) : (
                  <TypeAnimation
                    sequence={[
                      "MERN Stack Developer",
                      2000,
                      "React & Next.js Developer",
                      2000,
                      "Building Scalable Web Apps",
                      2000,
                      "Full Stack Developer",
                      2000,
                    ]}
                    speed={50}
                    repeat={Infinity}
                  />
                )}
              </span>
            </div>

            <p className={`mb-8 max-w-xl ${theme.textSecondary}`}>
              I build responsive full-stack applications, reusable UI components,
              and AI-powered integrations using React, Next.js, Node.js, Express,
              and MongoDB.
            </p>

            <div className="mb-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="rounded-lg bg-orange-500 px-6 py-3 text-white transition hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                View Projects
              </button>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border-2 border-orange-500 px-6 py-3 text-orange-500 transition hover:bg-orange-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                <Download size={18} aria-hidden="true" />
                Download Resume
              </a>

              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="rounded-lg border-2 border-orange-500 bg-white px-6 py-3 text-orange-500 transition hover:bg-orange-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 dark:bg-transparent dark:text-orange-400 dark:hover:bg-orange-500/10"
              >
                Contact Me
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-3 text-white transition hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 dark:bg-gray-800"
              >
                <FaGithub className="h-5 w-5" aria-hidden="true" />
                GitHub
              </a>

              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0A66C2] px-4 py-3 text-white transition hover:bg-[#0958a8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                <FaLinkedin className="h-5 w-5" aria-hidden="true" />
                LinkedIn
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
              <div className="text-center">
                <p className={`text-2xl font-bold ${theme.textPrimary}`}>MERN</p>
                <p className={`text-sm ${theme.textSecondary}`}>Full-Stack Focus</p>
              </div>
              <div className="text-center">
                <p className={`text-2xl font-bold ${theme.textPrimary}`}>AI</p>
                <p className={`text-sm ${theme.textSecondary}`}>Product Integrations</p>
              </div>
              <div className="text-center">
                <p className={`text-2xl font-bold ${theme.textPrimary}`}>UI</p>
                <p className={`text-sm ${theme.textSecondary}`}>Responsive Interfaces</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-orange-500">Open</p>
                <p className={`text-sm ${theme.textSecondary}`}>to Opportunities</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="relative aspect-square w-[320px] md:w-[400px]">
              <div className="absolute -inset-[3px]" style={{ animation: reduceMotion ? "none" : "fadeInUp 0.6s ease-out forwards" }}>
                <div className="h-full w-full bg-[conic-gradient(from_0deg,transparent_20%,#f97316_20%,transparent_45%)]" style={{ transform: "rotate(-90deg)" }} />
              </div>
              <div className="absolute inset-[3px] bg-white dark:bg-black" />
              <div className="relative h-full w-full overflow-hidden rounded-2xl">
                <img
                  src={image}
                  alt="Chittra Priya - Full Stack Developer"
                  className="h-full w-full object-cover"
                  width="800"
                  height="800"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>

              <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-3 rounded-full bg-white/85 px-3 py-2 shadow-md backdrop-blur dark:bg-black/60">
                <div className="flex h-6 w-6 items-center justify-center">
                  <SiReact className="text-2xl text-cyan-500" aria-label="React" />
                </div>
                <div className="flex h-6 w-6 items-center justify-center">
                  <SiNodedotjs className="text-2xl text-green-600" aria-label="Node.js" />
                </div>
                <div className="flex h-6 w-6 items-center justify-center">
                  <SiExpress className="text-2xl text-gray-700 dark:text-gray-200" aria-label="Express" />
                </div>
                <div className="flex h-6 w-6 items-center justify-center">
                  <SiTailwindcss className="text-2xl text-sky-500" aria-label="Tailwind CSS" />
                </div>
                <div className="flex h-6 w-6 items-center justify-center">
                  <SiMongodb className="text-2xl text-green-500" aria-label="MongoDB" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;