import { Briefcase, GraduationCap } from "lucide-react";

const experience = [
  {
    title: "MERN Stack Developer Intern",
    org: "GloAro Pvt Ltd",
    period: "Internship",
    points: [
      "Contributing to web application development using modern frontend and backend technologies.",
      "Working on CRM/ERP features, APIs, database integration, authentication/authorization, and UI development.",
      "Supporting bug fixing, testing, and improvements to existing application functionality.",
    ],
  },
  {
    title: "MERN Stack Developer Intern",
    org: "Peacock India Private Limited",
    period: "2 Months · Internship",
    points: [
      "Built and improved MERN stack features across frontend and backend.",
      "Worked with API integration, database operations, debugging, and practical feature delivery.",
    ],
  },
  {
    title: "Full Stack Developer (MERN) — Project Experience",
    org: "Self-Initiated Projects",
    period: "2025 — Present",
    points: [
      "Developed full-stack MERN applications with responsive React interfaces.",
      "Implemented authentication, CRUD operations, API integration, and state management.",
    ],
  },
  {
    title: "Branch Relationship Manager",
    org: "Innov Source Private Limited",
    period: "Jan 2018 — Feb 2022",
    points: [
      "Handled banking sales operations and customer relationship management.",
      "Processed loan and credit documentation while meeting operational targets.",
    ],
  },
];

const MyJourney = ({ darkMode }) => {
  return (
    <section id="journey" className={`scroll-mt-24 px-6 py-24 ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"}`}>
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <p className={`text-sm font-semibold uppercase tracking-[0.22em] ${darkMode ? "text-orange-300" : "text-orange-600"}`}>Experience & Education</p>
          <h2 className="mt-3 text-4xl font-bold">
            My <span className="text-orange-500">Journey</span>
          </h2>
        </div>

        <div className="space-y-12">
          <div>
            <h3 className="mb-5 flex items-center gap-2 text-2xl font-semibold">
              <Briefcase className="h-6 w-6 text-orange-500" aria-hidden="true" />
              Experience
            </h3>
            <div className="space-y-6">
              {experience.map((item) => (
                <article
                  key={`${item.title}-${item.org}`}
                  className={`rounded-2xl border p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/10 ${
                    darkMode ? "border-white/10 bg-gray-800" : "border-gray-200 bg-white"
                  }`}
                >
                  <h4 className="text-lg font-semibold">{item.title}</h4>
                  <p className="text-orange-500">{item.org}</p>
                  <p className={`mb-3 mt-1 text-sm ${darkMode ? "text-gray-400" : "text-gray-500"}`}>{item.period}</p>
                  <ul className={`list-disc space-y-1 pl-5 text-sm ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 flex items-center gap-2 text-2xl font-semibold">
              <GraduationCap className="h-6 w-6 text-orange-500" aria-hidden="true" />
              Education
            </h3>
            <article className={`rounded-2xl border p-6 shadow-lg ${darkMode ? "border-white/10 bg-gray-800" : "border-gray-200 bg-white"}`}>
              <h4 className="text-lg font-semibold">B.E. Electrical and Electronics Engineering</h4>
              <p className="text-orange-500">Arunai Engineering College, Tiruvannamalai</p>
              <p className={`mt-1 text-sm ${darkMode ? "text-gray-400" : "text-gray-500"}`}>2013 — 2017</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MyJourney;
