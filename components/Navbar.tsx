"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/#about" },
    { name: "Pricing", path: "/plans" },
    { name: "Intelligence", path: "/#intelligence" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="w-full max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex-shrink-0 flex items-center">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-8 h-8">
              <Image
                src="https://i.ibb.co/kgZG4DDQ/122151.png"
                alt="The Capital Guru"
                fill
                sizes="32px"
                className="object-contain"
                referrerPolicy="no-referrer"
                priority
              />
            </div>
            <span className="nav-logo-text">
              THE CAPITAL GURU
            </span>
          </Link>
        </div>

        <div className="hidden lg:flex items-center space-x-8">
          <div className="flex space-x-6 mr-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className="text-[13px] text-text-secondary hover:text-accent-gold transition-colors font-medium tracking-wide uppercase font-body"
              >
                {link.name}
              </Link>
            ))}
          </div>
          
          <div className="flex items-center space-x-6 border-l border-border pl-6">
            <a
              href={
                process.env.NEXT_PUBLIC_COSMOFEED_URL ||
                "https://cosmofeed.com/vig/6a0c3b251be92d0013bbe3c4"
              }
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[linear-gradient(135deg,#EED48F,#C59D3F)] text-black font-bold px-6 py-2.5 rounded text-[12px] tracking-[0.08em] uppercase transition-all hover:scale-105"
            >
              GET ACCESS NOW
            </a>
          </div>
        </div>

        <div className="flex lg:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center justify-center p-2 rounded-md text-text-secondary hover:text-white focus:outline-none"
          >
            <span className="sr-only">Open main menu</span>
            {isOpen ? (
              <X className="block h-6 w-6" />
            ) : (
              <Menu className="block h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-bg-card border-b border-border lg:hidden"
          >
            <div className="px-4 pt-2 pb-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  onClick={() => setIsOpen(false)}
                  className="mobile-nav-link"
                >
                  <span>{link.name}</span>
                  <ChevronRight size={16} className="opacity-30" />
                </Link>
              ))}
              <div className="pt-4 space-y-4">
                <a
                  href={
                    process.env.NEXT_PUBLIC_COSMOFEED_URL ||
                    "https://cosmofeed.com/vig/6a0c3b251be92d0013bbe3c4"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center bg-[linear-gradient(135deg,#EED48F,#C59D3F)] text-black font-bold px-6 py-3.5 text-[12px] tracking-[0.08em] uppercase block mobile-nav-cta flex items-center justify-center"
                  style={{ textDecoration: 'none' }}
                >
                  GET ACCESS NOW
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
