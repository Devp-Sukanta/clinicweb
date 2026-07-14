'use client'

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Stethoscope } from "lucide-react";

const navItems = [
  { label: "Home", active: true },
  { label: "About Us" },
  {
    label: "Services",
    hasDropdown: true,
    submenu: ["Cardiology", "Dermatology", "Neurology", "Pediatrics"],
  },
  {
    label: "Pages",
    hasDropdown: true,
    submenu: ["Our Doctors", "Pricing", "Testimonials", "FAQ"],
  },
  { label: "Blog" },
  { label: "Contact Us" },
];

const fadeDown = {
  hidden: { opacity: 0, y: -16 },
  visible: { opacity: 1, y: 0 },
};

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false); // mobile drawer
  const [openDropdown, setOpenDropdown] = useState(null); // desktop dropdown (by label)
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState(null); // mobile accordion (by label)
  const navRef = useRef(null);

  // Close desktop dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close everything (drawer, dropdowns) whenever the drawer is closed
  useEffect(() => {
    if (!menuOpen) setOpenMobileSubmenu(null);
  }, [menuOpen]);

  return (
    <header className="relative z-30">
      {/* Top utility bar */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeDown}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="hidden items-center justify-between border-b border-white/10 py-3 text-xs text-white/70 md:flex"
      >
        <div className="flex items-center gap-6">
          <span>Support: 24/7 Emergency Call</span>
          <span className="h-3 w-px bg-white/20" />
          <span>Email Us: Healthca@gmail.com</span>
        </div>
        <div className="flex items-center gap-3">
          {[
            { img: "/icons/communication.png", link: "#" },
            { img: "/icons/linkedin.png", link: "#" },
          ].map((item, i) => (
            <a
              key={i}
              href={item.link}
              aria-label="social link"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
            >
              <img src={item.img} className="w-full h-full object-cover" alt="" />
            </a>
          ))}
        </div>
      </motion.div>

      {/* Navbar */}
      <motion.nav
        ref={navRef}
        initial="hidden"
        animate="visible"
        variants={fadeDown}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
        className="relative flex items-center justify-between py-5"
      >
        <a href="#" className="flex items-center gap-2 text-white">
          <Stethoscope className="h-7 w-7" strokeWidth={2.5} />
          <span className="text-2xl font-bold tracking-tight">Healthca</span>
        </a>

        <ul className="hidden items-center gap-2 lg:flex">
          {navItems.map((item) => (
            <li key={item.label} className="relative">
              <button
                type="button"
                onClick={() =>
                  item.hasDropdown
                    ? setOpenDropdown((cur) => (cur === item.label ? null : item.label))
                    : undefined
                }
                className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition ${
                  item.active
                    ? "bg-white text-[#1b2566]"
                    : "text-white/85 hover:text-white"
                }`}
              >
                {item.label}
                {item.hasDropdown && (
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
                      openDropdown === item.label ? "rotate-180" : ""
                    }`}
                    strokeWidth={2.5}
                  />
                )}
              </button>

              {/* Desktop dropdown panel */}
              {item.hasDropdown && (
                <AnimatePresence>
                  {openDropdown === item.label && (
                    <motion.ul
                      initial={{ opacity: 0, y: -8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                      className="absolute left-0 top-full z-40 mt-2 w-52 overflow-hidden rounded-xl bg-white p-2 shadow-2xl shadow-black/30"
                    >
                      {item.submenu.map((sub) => (
                        <li key={sub}>
                          <a
                            href="#"
                            onClick={() => setOpenDropdown(null)}
                            className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-[#1b2566]"
                          >
                            {sub}
                          </a>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#"
            className="hidden rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1b2566] shadow-lg shadow-black/10 transition hover:bg-white/90 sm:inline-block"
          >
            Get Started
          </a>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white lg:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu backdrop */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-20 bg-black/40 backdrop-blur-sm lg:hidden"
            onClick={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile menu panel */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute left-5 right-5 top-[76px] z-30 rounded-2xl bg-[#1b2566] p-4 shadow-2xl ring-1 ring-white/15 sm:left-8 sm:right-8 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => (
                <li key={item.label}>
                  {item.hasDropdown ? (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMobileSubmenu((cur) =>
                            cur === item.label ? null : item.label
                          )
                        }
                        className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium ${
                          item.active ? "bg-white text-[#1b2566]" : "text-white/85"
                        }`}
                      >
                        {item.label}
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            openMobileSubmenu === item.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {openMobileSubmenu === item.label && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                            className="overflow-hidden pl-4"
                          >
                            {item.submenu.map((sub) => (
                              <li key={sub}>
                                <a
                                  href="#"
                                  onClick={() => setMenuOpen(false)}
                                  className="block rounded-lg px-4 py-2 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
                                >
                                  {sub}
                                </a>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <a
                      href="#"
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium ${
                        item.active ? "bg-white text-[#1b2566]" : "text-white/85"
                      }`}
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
              <li>
                <a
                  href="#"
                  className="mt-1 block rounded-xl bg-blue-500 px-4 py-3 text-center text-sm font-semibold text-white"
                >
                  Get Started
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}