import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Layers, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects, PROJECT_FILTERS } from "../data/projects";

const ProjectCard = ({ project, darkMode, reduceMotion, onPreview }) => {
  const hasLive = Boolean(project.live && project.live.startsWith("https://"));

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35 }}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border shadow-lg transition-shadow duration-300 hover:shadow-2xl hover:shadow-orange-500/10 ${
        darkMode ? "border-white/10 bg-gray-800/90" : "border-gray-200 bg-white"
      }`}
    >
      <div className="relative overflow-hidden">
        {project.image ? (
          <button
            type="button"
            onClick={() => onPreview(project)}
            className="block w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            aria-label={`Preview ${project.title} screenshot`}
          >
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              loading="lazy"
              decoding="async"
              width="1200"
              height="675"
              className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </button>
        ) : (
          <div className={`flex h-52 w-full items-center justify-center bg-gradient-to-br ${darkMode ? "from-orange-500/20 via-gray-800 to-emerald-500/10" : "from-orange-100 via-white to-emerald-50"}`}>
            <div className="text-center">
              <div className={`mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl ${darkMode ? "bg-white/10 text-orange-300" : "bg-orange-100 text-orange-600"}`}>
                <Layers className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className={`text-sm font-medium ${darkMode ? "text-gray-200" : "text-gray-700"}`}>{project.title}</p>
              <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-500"}`}>Screenshot coming soon</p>
            </div>
          </div>
        )}

        <div className="absolute left-3 top-3 flex gap-2">
          <span className="rounded-full bg-black/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white backdrop-blur">
            {project.category}
          </span>
          {project.featured && (
            <span className="rounded-full bg-orange-500/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
              Featured
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${darkMode ? "text-orange-300" : "text-orange-600"}`}>
          {project.subtitle}
        </p>
        <h3 className="mt-2 text-xl font-semibold">{project.title}</h3>
        <p className={`mt-3 text-sm leading-relaxed ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
          {project.description}
        </p>

        <details className={`mt-4 rounded-xl border px-4 py-3 ${darkMode ? "border-white/10 bg-white/[0.03]" : "border-gray-200 bg-gray-50"}`}>
          <summary className="cursor-pointer list-none text-sm font-medium text-orange-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500">
            Case study
          </summary>
          <div className={`mt-3 space-y-2 text-sm ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
            <p><span className="font-semibold text-inherit">Problem:</span> {project.caseStudy.problem}</p>
            <p><span className="font-semibold text-inherit">Solution:</span> {project.caseStudy.solution}</p>
            <p><span className="font-semibold text-inherit">Outcome:</span> {project.caseStudy.outcome}</p>
          </div>
        </details>

        <div className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className={`rounded-full px-2.5 py-1 text-xs ${
                darkMode ? "bg-white/8 text-gray-200 ring-1 ring-white/10" : "bg-orange-50 text-gray-700 ring-1 ring-orange-100"
              }`}
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={reduceMotion ? undefined : { y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 dark:bg-black"
          >
            <FaGithub size={16} aria-hidden="true" />
            GitHub
          </motion.a>

          {hasLive ? (
            <motion.a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={reduceMotion ? undefined : { y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <ExternalLink size={16} aria-hidden="true" />
              Live Demo
            </motion.a>
          ) : (
            <span className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium ${darkMode ? "bg-white/5 text-gray-400 ring-1 ring-white/10" : "bg-gray-100 text-gray-500 ring-1 ring-gray-200"}`}>
              <ExternalLink size={16} aria-hidden="true" />
              Demo on request
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
};

const Projects = ({ darkMode }) => {
  const [preview, setPreview] = useState(null);
  const [filter, setFilter] = useState("All");
  const reduceMotion = useReducedMotion();

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  useEffect(() => {
    if (!preview) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setPreview(null);
    };
    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [preview]);

  return (
    <section
      id="projects"
      className={`scroll-mt-24 px-6 py-24 ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"}`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className={`text-sm font-semibold uppercase tracking-[0.22em] ${darkMode ? "text-orange-300" : "text-orange-600"}`}>
            Selected Work
          </p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
            Projects & <span className="text-orange-500">Case Studies</span>
          </h2>
          <p className={`mt-4 text-base leading-relaxed ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
            Real-world builds focused on full-stack development, AI integration, and usable interfaces.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3" aria-label="Project filters">
          {PROJECT_FILTERS.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={active}
                className={`rounded-full px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                  active
                    ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20"
                    : darkMode
                      ? "border border-white/10 bg-white/[0.04] text-gray-300 hover:border-orange-400/40 hover:text-white"
                      : "border border-gray-200 bg-white text-gray-700 hover:border-orange-300 hover:text-orange-600"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <motion.div layout className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                darkMode={darkMode}
                reduceMotion={reduceMotion}
                onPreview={setPreview}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreview(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            role="dialog"
            aria-modal="true"
            aria-label={`Image preview: ${preview.title}`}
          >
            <div className="relative max-h-[90vh] w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
              <div className="mb-3 flex items-center justify-between gap-4 text-white">
                <div>
                  <p className="text-sm text-white/70">{preview.subtitle}</p>
                  <h3 className="text-lg font-semibold">{preview.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPreview(null)}
                  aria-label="Close preview"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-orange-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <motion.img
                src={preview.image}
                alt={`${preview.title} screenshot`}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                className="max-h-[80vh] w-full rounded-xl object-contain shadow-2xl"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
