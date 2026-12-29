"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Menu ke saare links ek jagah — naya page add karna ho to bas yahan ek line badhao
const NAV_LINKS = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "News", href: "/news" },
  { label: "Knowledge", href: "/knowledge" },
  { label: "Tools", href: "/tools" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="font-heading text-2xl font-bold tracking-tight"
        >
          IN₹<span className="text-brand-green">invester</span>
        </Link>

        {/* Desktop menu */}
        <div className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          onClick={toggleMenu}
          aria-label="Toggle menu"
          className="-mr-2 p-2 text-foreground transition-colors hover:text-brand-green focus:outline-none md:hidden"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 top-16 w-full overflow-hidden border-t border-border bg-background/95 shadow-xl backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col space-y-4 px-4 py-4">
              {NAV_LINKS.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={`py-2 font-medium text-foreground transition-colors hover:text-brand-green ${
                    index !== NAV_LINKS.length - 1
                      ? "border-b border-border/50"
                      : ""
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}