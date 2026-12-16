import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";

const navItems = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Journey", id: "journey" },
  { name: "Certificates", id: "certificates" },
  { name: "Contact", id: "contact" },
];

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  const lightColors = {
    navBg: "bg-linear-to-br from-orange-200 to-white",
    textPrimary: "text-gray-900",
    textSecondary: "text-gray-800",
    textActive: "text-orange-500",
    indicator: "from-orange-500 to-amber-500",
    button: "from-orange-500 to-amber-500",
  };

  const darkColors = {
    navBg: "bg-linear-to-br from-gray-700/90 to-black/90",
    textPrimary: "text-white",
    textSecondary: "text-gray-300",
    textActive: "text-orange-400",
    indicator: "from-orange-500 to-amber-500",
    button: "from-orange-500 to-amber-500",
  };

  const colors = darkMode ? darkColors : lightColors;

  const handleNavClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
  };

  return (
    <div className="fixed z-50 mt-4 flex w-full justify-center px-4">
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`relative flex w-full max-w-6xl items-center justify-center ${colors.navBg} rounded-2xl px-4 py-2 shadow-lg backdrop-blur-lg lg:px-8`}
        aria-label="Primary navigation"
      >
        <div className="flex w-full items-center justify-between gap-4">
          <a
            href="#home"
            onClick={() => handleNavClick("home")}
            className="flex items-center space-x-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            aria-label="Go to home section"
          >
            <span
              style={{ textTransform: "none", fontFamily: "Cinzel, serif" }}
              className="text-xl font-bold text-orange-500"
            >
              My{" "}
              <span className={`text-xl font-bold ${colors.textPrimary}`}>
                Portfolio
              </span>
            </span>
          </a>

          <div className="hidden items-center space-x-6 lg:flex">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? "true" : undefined}
                  className="relative rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                >
                  <motion.span
                    className={`font-medium transition-colors duration-300 ${
                      isActive ? colors.textActive : `${colors.textSecondary} hover:text-orange-500`
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item.name}
                  </motion.span>
                  {isActive && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className={`absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-linear-to-r ${colors.indicator}`}
                    />
                  )}
                </a>
              );
            })}
          </div>

          <div className="flex items-center space-x-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleDarkMode}
              className={`rounded-full p-2 transition-colors ${darkMode ? "bg-gray-700" : "bg-gray-200"} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500`}
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              type="button"
            >
              {darkMode ? (
                <Sun className="h-5 w-5 text-yellow-300" />
              ) : (
                <Moon className="h-5 w-5 text-gray-700" />
              )}
            </motion.button>

            <motion.a
              href="#contact"
              onClick={() => handleNavClick("contact")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`hidden rounded-full bg-linear-to-r px-6 py-2 font-semibold text-white shadow-md transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 lg:block ${colors.button}`}
            >
              Hire Me
            </motion.a>

            <div className="flex items-center lg:hidden">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMenuOpen((prev) => !prev)}
                className={`rounded-lg p-2 ${darkMode ? "bg-gray-700" : "bg-gray-200"} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500`}
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-nav-menu"
                type="button"
              >
                {isMenuOpen ? (
                  <X className={`h-5 w-5 ${darkMode ? "text-white" : "text-gray-700"}`} />
                ) : (
                  <Menu className={`h-5 w-5 ${darkMode ? "text-white" : "text-gray-700"}`} />
                )}
              </motion.button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            transition={{ duration: 0.25 }}
            className={`absolute top-full left-0 right-0 mt-2 rounded-xl border shadow-lg backdrop-blur-lg lg:hidden ${darkMode ? "border-gray-700 bg-gray-900/95" : "border-gray-200 bg-white/95"}`}
          >
            <div className="space-y-2 px-4 py-3">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={`block rounded-lg px-4 py-3 text-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                      isActive
                        ? darkMode
                          ? "bg-gray-800 text-orange-400"
                          : "bg-orange-50 text-orange-600"
                        : darkMode
                          ? "text-gray-200 hover:bg-gray-800"
                          : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {item.name}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={() => handleNavClick("contact")}
                className={`block rounded-lg bg-linear-to-r py-3 px-4 text-center font-semibold text-white shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${colors.button}`}
              >
                Hire Me
              </a>
            </div>
          </motion.div>
        )}
      </motion.nav>
    </div>
  );
};

export default Navbar;
