"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Zap,
  Calculator,
  BookOpen,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

const VALUES = [
  {
    title: "Live and honest data",
    desc: "Prices, graphs and market movement update in real time, so you always see what the market is actually doing — not yesterday's screenshot.",
    icon: Zap,
    iconColor: "text-yellow-400",
  },
  {
    title: "Free tools for everyone",
    desc: "SIP, EMI, Lumpsum and Inflation calculators that are fast, clear and completely free. No sign-up, no paywall, no ads in your face.",
    icon: Calculator,
    iconColor: "text-brand-green",
  },
  {
    title: "Learning without jargon",
    desc: "Short, simple lessons and posts that explain investing in plain English, made for Indian beginners who are starting from zero.",
    icon: BookOpen,
    iconColor: "text-blue-400",
  },
  {
    title: "Education, not advice",
    desc: "We are not SEBI registered and we never tell you what to buy. We give you data, tools and knowledge so you can decide for yourself.",
    icon: ShieldCheck,
    iconColor: "text-red-400",
  },
];

export default function About() {
  return (
    <div className="relative mx-auto w-full max-w-6xl px-4 pb-20">
      <div className="pointer-events-none absolute -top-10 left-0 h-40 w-72 rounded-full bg-brand-green/15 blur-[80px]" />

      {/* Header */}
      <section className="relative py-12 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-2 text-xs uppercase tracking-widest text-brand-green">
            About Us
          </p>
          <h1 className="max-w-3xl font-heading text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            Built for the modern{" "}
            <span className="text-brand-green">Indian investor.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Inrinvester started with a simple frustration: finance websites
            are either full of noise and ads, or so complicated that a
            beginner gives up in five minutes. We are building the opposite —
            a clean, fast place where live market data, free calculators and
            simple lessons live together, with absolute clarity.
          </p>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            Whether you are planning your first SIP of ₹500, checking gold
            and silver prices, or just trying to understand how inflation
            eats your savings, Inrinvester gives you the numbers and the
            knowledge in one place.
          </p>
        </motion.div>
      </section>

      {/* What we stand for */}
      <section className="relative border-t border-border py-12 md:py-16">
        <h2 className="mb-4 font-heading text-3xl font-bold md:text-4xl">
          What we stand for
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {VALUES.map((value, i) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative border-t border-border px-2 py-10 transition-colors duration-300 first:border-t-0 hover:border-brand-green/60 md:px-8 md:first:pl-2"
              >
                <div className="pointer-events-none absolute left-8 top-10 h-24 w-24 rounded-full bg-brand-green/20 opacity-0 blur-[50px] transition-opacity duration-500 group-hover:opacity-100" />

                <Icon
                  className={
                    "relative mb-6 h-8 w-8 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110 " +
                    value.iconColor
                  }
                />
                <h3 className="relative mb-3 font-heading text-xl font-bold transition-colors group-hover:text-brand-green">
                  {value.title}
                </h3>
                <p className="relative leading-relaxed text-muted-foreground">
                  {value.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Closing */}
      <section className="relative border-t border-border py-12 md:py-16">
        <h2 className="font-heading text-3xl font-bold md:text-4xl">
          Start where you are.
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
          You do not need a big salary or a finance degree to begin. You need
          clear information, a small monthly habit, and patience. Explore the
          live dashboard, try a calculator, or read a two-minute lesson —
          your future self will thank you.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link href="/dashboard">
            <motion.button
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-green px-6 py-3 font-medium text-white shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:bg-[#059669] sm:w-auto"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
            >
              Launch Dashboard <ArrowRight className="h-4 w-4" />
            </motion.button>
          </Link>
          <Link href="/tools">
            <button className="w-full rounded-lg border border-border px-6 py-3 font-medium transition-colors hover:border-brand-green/50 hover:text-brand-green sm:w-auto">
              View Free Tools
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}