import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Search,
  Server,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { FaCss3Alt } from "react-icons/fa";
import {
  SiDocker,
  SiDrizzle,
  SiExpress,
  SiFastapi,
  SiFramer,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNetlify,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPython,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { skillCategories } from "../data/skills";

const iconMap = {
  Layout,
  Server,
  Database,
  Wrench,
  BrainCircuit,
  Sparkles,
  Code2,
  FaCss3Alt,
  SiDocker,
  SiDrizzle,
  SiExpress,
  SiFastapi,
  SiFramer,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNetlify,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPython,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
};

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.04 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

function SkillChip({ skill, darkMode }) {
  const Icon = iconMap[skill.icon] || Code2;
  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className={`group/chip flex items-center gap-2 rounded-xl border px-3 py-2 text-sm transition-colors duration-200 ${
        darkMode
          ? "border-white/10 bg-white/[0.04] hover:border-white/20 hover:bg-white/[0.09]"
          : "border-gray-200 bg-gray-50 hover:border-orange-200 hover:bg-white"
      }`}
      title={skill.name}
    >
      <span
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
        style={{ backgroundColor: `${skill.color}1A`, color: skill.color }}
      >
        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      </span>
      <span className={`min-w-0 flex-1 truncate font-medium ${darkMode ? "text-gray-200" : "text-gray-700"}`}>
        {skill.name}
      </span>
    </motion.div>
  );
}

const Skills = ({ darkMode }) => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [query, setQuery] = useState("");
  const reduceMotion = useReducedMotion();

  const filters = useMemo(
    () => [{ id: "all", label: "All" }, ...skillCategories.map((c) => ({ id: c.id, label: c.title.replace(" & Tools", "") }))],
    [],
  );

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return skillCategories
      .map((category) => {
        if (activeFilter !== "all" && category.id !== activeFilter) return null;
        const skills = q ? category.skills.filter((s) => s.name.toLowerCase().includes(q)) : category.skills;
        if (q && skills.length === 0) return null;
        return { ...category, skills };
      })
      .filter(Boolean);
  }, [activeFilter, query]);

  const totalSkills = skillCategories.reduce((sum, c) => sum + c.skills.length, 0);
  const visibleSkills = filteredCategories.reduce((sum, c) => sum + c.skills.length, 0);

  return (
    <section
      id="skills"
      className={`relative overflow-hidden px-6 py-24 transition-colors duration-300 ${darkMode ? "bg-[#0b1220] text-white" : "bg-gray-50 text-gray-900"}`}
    >
      <div className="pointer-events-none absolute inset-0">
        <motion.div aria-hidden="true" animate={reduceMotion ? undefined : { x: [0, 30, 0], y: [0, -20, 0] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }} className={`absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full blur-3xl ${darkMode ? "bg-orange-500/15" : "bg-orange-300/30"}`} />
        <motion.div aria-hidden="true" animate={reduceMotion ? undefined : { x: [0, -20, 0], y: [0, 25, 0] }} transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }} className={`absolute top-1/3 -left-16 h-72 w-72 rounded-full blur-3xl ${darkMode ? "bg-emerald-500/10" : "bg-emerald-200/50"}`} />
        <motion.div aria-hidden="true" animate={reduceMotion ? undefined : { x: [0, 20, 0], y: [0, -15, 0] }} transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }} className={`absolute bottom-0 right-0 h-80 w-80 rounded-full blur-3xl ${darkMode ? "bg-cyan-500/10" : "bg-cyan-200/40"}`} />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.5 }} className="mx-auto max-w-3xl text-center">
          <span className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium ${darkMode ? "border-orange-400/30 bg-orange-500/10 text-orange-300" : "border-orange-200 bg-orange-50 text-orange-600"}`}>
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Technical Skillset
          </span>
          <h2 className="mt-5 text-4xl font-bold tracking-tight md:text-5xl">
            Skills & <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-emerald-400 bg-clip-text text-transparent">Expertise</span>
          </h2>
          <p className={`mx-auto mt-4 max-w-2xl text-base leading-relaxed ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
            A curated dashboard of the technologies and practices I use to build modern, reliable, and user-focused products.
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.45, delay: 0.05 }} className={`mx-auto mt-10 max-w-5xl rounded-2xl border p-4 backdrop-blur-xl md:p-5 ${darkMode ? "border-white/10 bg-white/[0.04] shadow-[0_10px_40px_rgba(0,0,0,0.25)]" : "border-gray-200/80 bg-white/80 shadow-[0_10px_40px_rgba(15,23,42,0.06)]"}`}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search className={`pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 ${darkMode ? "text-gray-400" : "text-gray-500"}`} aria-hidden="true" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search technologies..."
                aria-label="Search skills"
                className={`w-full rounded-xl border py-3 pl-10 pr-10 text-sm outline-none transition focus:ring-2 focus:ring-orange-400/50 ${darkMode ? "border-white/10 bg-[#0f172a]/80 text-white placeholder:text-gray-500" : "border-gray-200 bg-white text-gray-900 placeholder:text-gray-400"}`}
              />
              {query && (
                <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className={`absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 transition ${darkMode ? "text-gray-400 hover:bg-white/10 hover:text-white" : "text-gray-500 hover:bg-gray-100 hover:text-gray-800"}`}>
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className={`mr-1 text-sm ${darkMode ? "text-gray-400" : "text-gray-500"}`}>{visibleSkills}/{totalSkills} skills</span>
              {filters.map((filter) => {
                const active = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setActiveFilter(filter.id)}
                    aria-pressed={active}
                    className={`rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400/70 ${
                      active
                        ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/20"
                        : darkMode
                          ? "border border-white/10 bg-white/[0.03] text-gray-300 hover:border-orange-400/40 hover:text-white"
                          : "border border-gray-200 bg-white text-gray-600 hover:border-orange-300 hover:text-orange-600"
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {filteredCategories.length > 0 ? (
            <motion.div key={`${activeFilter}-${query}`} variants={containerVariants} initial="hidden" animate="show" exit={{ opacity: 0, y: 12 }} className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredCategories.map((category) => {
                const CategoryIcon = iconMap[category.icon] || Code2;
                return (
                  <motion.article key={category.id} variants={cardVariants} whileHover={reduceMotion ? undefined : { y: -6 }} className={`group relative overflow-hidden rounded-2xl border p-6 backdrop-blur-xl transition-all duration-300 ${category.ring} hover:ring-1 ${darkMode ? "border-white/10 bg-white/[0.04] shadow-[0_8px_30px_rgba(0,0,0,0.2)] hover:bg-white/[0.06]" : "border-gray-200/80 bg-white/85 shadow-[0_8px_30px_rgba(15,23,42,0.06)] hover:shadow-[0_16px_40px_rgba(15,23,42,0.1)]"}`}>
                    <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${category.accent} opacity-70 transition-opacity duration-300 group-hover:opacity-100`} />
                    <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-orange-500/10 blur-2xl transition-transform duration-500 group-hover:scale-125" />
                    <div className="relative">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span className={`flex h-11 w-11 items-center justify-center rounded-xl border ${darkMode ? "border-white/10 bg-[#0f172a]/80 text-orange-300" : "border-orange-100 bg-orange-50 text-orange-600"}`}>
                            <CategoryIcon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <div>
                            <h3 className="text-lg font-semibold tracking-tight">{category.title}</h3>
                            <p className={`mt-1 text-xs ${darkMode ? "text-gray-400" : "text-gray-500"}`}>{category.skills.length} {category.skills.length === 1 ? "technology" : "technologies"}</p>
                          </div>
                        </div>
                        <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] ${darkMode ? "bg-emerald-500/10 text-emerald-300" : "bg-emerald-50 text-emerald-700"}`}>Stack</span>
                      </div>
                      <p className={`mt-4 text-sm leading-relaxed ${darkMode ? "text-gray-300" : "text-gray-600"}`}>{category.description}</p>
                      <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {category.skills.map((skill) => (
                          <SkillChip key={`${category.id}-${skill.name}`} skill={skill} darkMode={darkMode} />
                        ))}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          ) : (
            <motion.div key="empty" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className={`mt-10 rounded-2xl border px-6 py-14 text-center ${darkMode ? "border-white/10 bg-white/[0.03]" : "border-gray-200 bg-white"}`}>
              <div className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full ${darkMode ? "bg-white/5 text-gray-300" : "bg-gray-100 text-gray-600"}`}>
                <Search className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">No matching skills</h3>
              <p className={`mt-2 text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Try a different keyword or switch the category filter.</p>
              <button type="button" onClick={() => { setQuery(""); setActiveFilter("all"); }} className="mt-5 rounded-full bg-orange-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500">
                Clear filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Skills;
