"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Machines", href: "#machines" },
  { name: "Projects", href: "#projects" },
  { name: "Industries", href: "#industries" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white shadow-soft py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto container-px flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-[#178A43] flex items-center justify-center shadow-green-glow group-hover:scale-105 transition-transform">
              <span className="font-heading font-extrabold text-white text-lg">DV</span>
            </div>
            <div className="flex flex-col leading-none">
              <span
                className={`font-heading font-extrabold text-xl tracking-tight ${
                  scrolled ? "text-charcoal" : "text-white"
                }`}
              >
                DV Smart
              </span>
              <span
                className={`text-[9px] font-body font-medium tracking-[0.18em] uppercase ${
                  scrolled ? "text-gray-500" : "text-gray-200"
                }`}
              >
                Engineering Solutions
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-body font-medium transition-colors ${
                  scrolled
                    ? "text-charcoal hover:text-[#178A43] hover:bg-light-gray"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+923001234567"
              className={`flex items-center gap-2 text-sm font-body font-medium ${
                scrolled ? "text-charcoal" : "text-white"
              }`}
            >
              <Phone className="w-4 h-4" />
              <span>+92 300 1234567</span>
            </a>
            <Button
              asChild
              className="bg-[#178A43] hover:bg-[#0F6B33] text-white shadow-green-glow"
            >
              <a href="#contact">Get a Quote</a>
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(true)}
            className={`lg:hidden p-2 rounded-lg ${
              scrolled ? "text-charcoal" : "text-white"
            }`}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <div
              className="absolute inset-0 bg-charcoal/50 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="absolute right-0 top-0 bottom-0 w-[80%] max-w-sm bg-white shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#178A43] flex items-center justify-center">
                    <span className="font-heading font-extrabold text-white text-lg">DV</span>
                  </div>
                  <span className="font-heading font-extrabold text-xl text-charcoal">DV Smart</span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-lg text-gray-500 hover:bg-light-gray"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <nav className="flex-1 p-6 flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-3 rounded-lg text-charcoal hover:bg-light-gray hover:text-[#178A43] font-body font-medium transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </nav>
              <div className="p-6 border-t border-gray-100 flex flex-col gap-3">
                <a
                  href="tel:+923001234567"
                  className="flex items-center justify-center gap-2 py-3 rounded-lg border border-gray-200 text-charcoal font-body font-medium"
                >
                  <Phone className="w-4 h-4" />
                  +92 300 1234567
                </a>
                <Button
                  asChild
                  className="bg-[#178A43] hover:bg-[#0F6B33] text-white"
                >
                  <a href="#contact" onClick={() => setMobileOpen(false)}>
                    Get a Quote
                  </a>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
