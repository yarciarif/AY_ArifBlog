/* eslint-disable no-undef */
import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import DarkModeToggle from "../DarkModeToggle";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { name: "Projeler", path: "/projects" },
    { name: "Hakkımda", path: "/about" },
    { name: "Deneyim", path: "/experience" },
    { name: "İletişim", path: "/contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled
          ? "bg-(--bg)/80 backdrop-blur-xl border-b border-(--border)/40 py-3 shadow-sm"
          : "bg-(--bg-soft)/30 backdrop-blur-md py-5" // Sayfa başındayken bile çok hafif bir doku
      }`}
    >
      {/* Navbar'ın arkasına çok ince bir renk sızıntısı ekliyoruz (Glow Effect) */}
      <div className="absolute inset-0 bg-(--accent)/[0.02] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-[5%] flex items-center justify-between">
        {/* 🚀 Logo */}
        <Link
          onClick={() => setIsOpen(false)}
          to="/"
          className="flex items-center gap-3 group"
        >
          <div className="relative w-10 h-10 bg-(--accent) rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-(--accent)/20 group-hover:rotate-[10deg] transition-transform duration-300">
            <span className="text-lg">A</span>
          </div>
          <span className="text-xl font-black text-(--text-h) tracking-tighter">
            arif<span className="text-(--accent)">.</span>dev
          </span>
        </Link>

        {/* 💻 Masaüstü Menü - Hafif renkli kapsül */}
        <div className="hidden md:flex items-center gap-1 bg-(--bg)/40 backdrop-blur-md p-1.5 rounded-2xl border border-(--border)/20 shadow-inner">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `relative px-5 py-2 text-sm font-semibold transition-all duration-300 rounded-xl ${
                  isActive
                    ? "text-(--accent)"
                    : "text-(--text) hover:text-(--text-h)"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="relative z-10">{item.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-active"
                      className="absolute inset-0 bg-(--bg-soft) shadow-sm border border-(--border)/50 rounded-xl -z-0"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* 🛠️ Sağ Araçlar */}
        <div className="flex items-center gap-3">
          <div className="bg-(--bg-soft)/60 backdrop-blur-sm p-1 rounded-xl border border-(--border)/30 hover:border-(--accent)/30 transition-colors">
            <DarkModeToggle />
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 text-(--text-h) bg-(--bg-soft)/60 rounded-xl border border-(--border)/30"
          >
            <span
              className={`w-5 h-0.5 bg-current transition-all ${isOpen ? "rotate-45 translate-y-2" : ""}`}
            />
            <span
              className={`w-5 h-0.5 bg-current transition-all ${isOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`w-5 h-0.5 bg-current transition-all ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* 📱 Mobil Menü */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-(--bg)/98 backdrop-blur-2xl border-b border-(--border)/50 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-3">
              {menuItems.map((item, idx) => (
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  key={item.name}
                >
                  <NavLink
                    onClick={() => setIsOpen(false)}
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-6 py-4 rounded-2xl font-bold text-lg transition-all ${
                        isActive
                          ? "bg-(--accent)/10 text-(--accent) border border-(--accent)/20"
                          : "bg-(--bg-soft)/30 text-(--text) hover:bg-(--accent)/5"
                      }`
                    }
                  >
                    {item.name}
                    // eslint-disable-next-line no-undef
                    <span className={isActive ? "opacity-100" : "opacity-20"}>
                      →
                    </span>
                  </NavLink>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
