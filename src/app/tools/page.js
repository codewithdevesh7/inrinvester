"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  TrendingUp,
  Calculator,
  Globe,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

/* ---------- Tools list ---------- */

const TOOLS = [
  {
    title: "SIP Calculator",
    desc: "Invest a little every month and see how much it can grow over the years.",
    href: "/tools/sip-calculator",
    icon: TrendingUp,
    iconColor: "text-brand-green",
  },
  {
    title: "EMI Planner",
    desc: "Know your monthly loan installment and the total interest before you borrow.",
    href: "/tools/emi-calculator",
    icon: Calculator,
    iconColor: "text-blue-400",
  },
  {
    title: "Lumpsum Growth",
    desc: "Invest once and watch how your money grows with time.",
    href: "/tools/lumpsum",
    icon: Globe,
    iconColor: "text-purple-400",
  },
  {
    title: "Inflation Impact",
    desc: "See how inflation eats the value of your money — what today's ₹100 will be worth tomorrow.",
    href: "/tools/inflation",
    icon: ShieldCheck,
    iconColor: "text-red-400",
  },
];

/* ---------- Tools Page ---------- */

export default function Tools() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20">
      <section className="relative py-12 md:py-16">
        <div className="pointer-events-none absolute -top-10 left-0 h-40 w-72 rounded-full bg-brand-green/15 blur-[80px]" />
        <p className="relative mb-2 text-xs uppercase tracking-widest text-brand-green">
          Free Tools
        </p>
        <h1 className="relative font-heading text-4xl font-extrabold tracking-tight md:text-6xl">
          Precision <span className="text-brand-green">Tools</span>
        </h1>
        <p className="relative mt-3 max-w-xl text-muted-foreground">
          The math behind your financial freedom. All four calculators are
          completely free, no login needed.
        </p>
      </section>

      <section className="border-t border-border">
        {TOOLS.map((tool, i) => {
          const Icon = tool.icon;
          return (
            <motion.div
              key={tool.title}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                href={tool.href}
                className="group relative flex items-center gap-5 border-b border-border px-2 py-8 transition-all duration-300 hover:border-brand-green/60 hover:pl-5"
              >
                <div className="pointer-events-none absolute left-12 top-1/2 h-20 w-20 -translate-y-1/2 rounded-full bg-brand-green/20 opacity-0 blur-[45px] transition-opacity duration-500 group-hover:opacity-100" />

                <span className="relative font-mono text-sm text-muted-foreground">
                  {"0" + (i + 1)}
                </span>

                <Icon
                  className={
                    "relative h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-110 " +
                    tool.iconColor
                  }
                />

                <span className="relative min-w-0 flex-1">
                  <span className="block font-heading text-xl font-bold transition-colors group-hover:text-brand-green md:text-2xl">
                    {tool.title}
                  </span>
                  <span className="mt-1 block max-w-xl text-sm leading-relaxed text-muted-foreground">
                    {tool.desc}
                  </span>
                </span>

                <span className="relative hidden text-xs uppercase tracking-wider text-muted-foreground sm:block">
                  Launch
                </span>
                <ArrowUpRight className="relative h-6 w-6 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-green" />
              </Link>
            </motion.div>
          );
        })}
      </section>
    </div>
  );
}