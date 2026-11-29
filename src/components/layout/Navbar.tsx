"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useLenis } from "lenis/react";

const navLinks = [
  { name: "Home", href: "#top", id: "top" },
  { name: "Countdown", href: "#countdown", id: "countdown" },
  { name: "Contact", href: "#contact", id: "contact" },
  { name: "Location", href: "#location", id: "location" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("top");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["top", "countdown", "contact", "location"];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: "-40% 0px -45% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(href, { offset: -72 });
      } else {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out",
        isScrolled || isMobileMenuOpen
          ? "bg-[#f4f7f8]/90 backdrop-blur-xl border-b border-[#032230]/10 py-3"
          : "bg-transparent py-4 sm:py-5"
      )}
    >
      <div className="container section-shell flex items-center justify-between">
        {/* Logo */}
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, "#top")}
          className="group z-50 relative block h-10 w-36 sm:w-44"
        >
          <Image
            src="/image.png"
            alt="AquaTown Logo"
            fill
            className="object-contain object-left origin-left scale-[2.1] sm:scale-[2.35] mix-blend-multiply"
            priority
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={cn(
                  "text-xs font-bold uppercase tracking-[0.16em] px-4 py-2 transition-colors",
                  isActive
                    ? "text-[#087ea4]"
                    : "text-[#032230]/65 hover:text-[#032230]"
                )}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Right CTA */}
        <div className="hidden md:flex items-center justify-end w-36 sm:w-44">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="text-xs font-bold uppercase tracking-wider px-5 py-2.5 bg-[#032230] text-white hover:bg-[#087ea4] transition-colors"
          >
            Get in Touch
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden z-50 p-2 text-[#032230]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={
            isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 right-0 bg-[#f4f7f8]/95 backdrop-blur-xl border-b border-[#032230]/10 overflow-hidden md:hidden"
          >
            <div className="flex flex-col px-4 py-5 gap-1">
              {[
                ...navLinks,
                { name: "Get in Touch", href: "#contact", id: "contact" },
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={cn(
                    "text-sm font-bold uppercase tracking-wider px-4 py-3.5 transition-colors",
                    activeSection === link.id
                      ? "text-[#087ea4]"
                      : "text-[#032230]"
                  )}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
