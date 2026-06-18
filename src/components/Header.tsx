import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { PageId } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
}

export default function Header({
  currentPage,
  setCurrentPage,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setLocalTime(now.toLocaleTimeString("en-US", { hour12: false }));
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "shop", label: "Store" },
    { id: "about", label: "About Us" },
  ] as const;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-black/90 backdrop-blur-md">
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-6 lg:px-12">
        {/* Logo */}
        <button
          onClick={() => {
            setCurrentPage("home");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="group flex flex-col justify-start cursor-pointer text-left focus:outline-none"
          id="logo-button"
        >
          <span className="text-3xl font-black italic tracking-tighter text-white uppercase leading-none">
            CAPITAL MUSIC
          </span>
          <span className="text-[9px] uppercase tracking-[0.4em] font-extrabold text-gold-400 mt-1.5">
            PREMIUM INSTRUMENT STORE
          </span>
        </button>

        {/* Desktop Nav with Nordic style */}
        <nav className="hidden md:flex items-center space-x-10">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`transition-all duration-200 cursor-pointer text-[11px] uppercase tracking-[0.2em] font-bold pb-1 ${
                  isActive
                    ? "text-white border-b border-white"
                    : "text-white/40 hover:text-white"
                }`}
                id={`nav-link-${item.id}`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Empty space replacing coordinates */}
        <div className="hidden lg:block w-4" />

        {/* Cart Trigger & Mobile Toggle with simple border design */}
        <div className="flex items-center space-x-5">
          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 md:hidden bg-transparent text-white/60 hover:text-white cursor-pointer"
            id="mobile-menu-toggle"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute left-0 top-24 z-30 w-full border-b border-white/10 bg-black px-6 py-8 md:hidden"
          >
            <div className="flex flex-col space-y-6">
              {navItems.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentPage(item.id);
                      setMobileMenuOpen(false);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className={`text-left text-xs uppercase tracking-[0.2em] font-bold py-2 border-b border-white/5 ${
                      isActive ? "text-white" : "text-white/40 hover:text-white"
                    }`}
                    id={`mobile-nav-${item.id}`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
