"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, TrendingDown } from "lucide-react";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Knowledge", href: "/knowledge" },
  { label: "Tools", href: "/tools" },
];

export default function NotFound() {
  return (
    <div className="relative flex flex-col items-center overflow-x-clip px-4 py-24 text-center md:py-32">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-40">
        <div className="absolute left-1/2 top-10 h-64 w-64 -translate-x-1/2 rounded-full bg-danger/20 blur-[110px]" />
        <div className="absolute bottom-0 right-[10%] h-48 w-48 rounded-full bg-brand-green/15 blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative"
      >
        <p className="mb-4 flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-danger">
          <TrendingDown className="h-4 w-4" />
          This asset crashed to zero
        </p>

        <h1 className="font-heading text-8xl font-extrabold leading-none tracking-tight md:text-[10rem]">
          4<span className="text-danger">0</span>4
        </h1>

        <h2 className="mt-6 font-heading text-3xl font-bold md:text-4xl">
          Page not found
        </h2>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          The page you are looking for does not exist, or it may have been
          moved. Even the best investors take a wrong turn sometimes.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/">
            <motion.button
              className="rounded-lg bg-brand-green px-6 py-3 font-medium text-white shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:bg-[#059669]"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
            >
              Back to Home
            </motion.button>
          </Link>
          <Link href="/dashboard">
            <button className="rounded-lg border border-border px-6 py-3 font-medium transition-colors hover:border-brand-green/50 hover:text-brand-green">
              Open Dashboard
            </button>
          </Link>
        </div>

        {/* Quick links */}
        <div className="mt-16 border-t border-border pt-8">
          <p className="mb-4 text-xs uppercase tracking-widest text-muted-foreground">
            Or jump to
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {QUICK_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex items-center gap-1 font-medium text-muted-foreground transition-colors hover:text-brand-green"
              >
                {link.label}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}