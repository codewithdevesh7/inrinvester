"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Clock } from "lucide-react";

/* ---------- Lessons ---------- */

const LESSONS = [
  {
    title: "What is SIP and why does it work?",
    level: "Beginner",
    minutes: 4,
    body: [
      "SIP means Systematic Investment Plan. Instead of investing a large amount at once, you invest a fixed amount every month in a mutual fund — for example ₹5,000 on the 5th of every month.",
      "When markets fall, your ₹5,000 buys more units. When markets rise, it buys fewer units. Over time your average cost stays balanced. This is called rupee cost averaging, and it removes the stress of guessing the right time to invest.",
      "The real power of SIP is compounding. Your gains start earning their own gains. That is why starting early matters more than starting big — ₹5,000 a month from age 25 can beat ₹10,000 a month from age 35.",
    ],
  },
  {
    title: "Mutual funds explained simply",
    level: "Beginner",
    minutes: 5,
    body: [
      "A mutual fund pools money from thousands of investors and a professional manager invests it in shares, bonds, or both. You own units of the fund, and the value of each unit is called NAV.",
      "Equity funds invest mostly in shares and suit long-term goals of 5 years or more. Debt funds invest in bonds and are steadier, good for short-term goals. Hybrid funds mix both.",
      "Always choose the direct plan over the regular plan of the same fund — it has lower charges, so more of your money stays invested. And check the expense ratio: lower is better.",
    ],
  },
  {
    title: "Index funds vs active funds",
    level: "Beginner",
    minutes: 4,
    body: [
      "An index fund simply copies a market index like Nifty 50. It does not try to beat the market, it just matches it — which is why its charges are very low.",
      "An active fund has a manager who picks shares to try and beat the index. Some succeed for a few years, but most active funds fail to beat their index over long periods, especially after their higher charges.",
      "For most beginners, a Nifty 50 or Nifty Next 50 index fund is a calm, low-cost starting point. You can always add other funds later as you learn.",
    ],
  },
  {
    title: "How the stock market actually works",
    level: "Beginner",
    minutes: 6,
    body: [
      "When you buy a share, you own a small piece of that company. If the company grows and earns more, your piece becomes more valuable. If it struggles, the value falls.",
      "Prices move every second because buyers and sellers keep changing their minds about what a company is worth. News, results, interest rates, and even global events push prices up and down.",
      "In the short term, the market behaves like a voting machine — driven by mood. In the long term, it behaves like a weighing machine — driven by real business growth. Long-term investors use this to their advantage.",
    ],
  },
  {
    title: "The rule of 72",
    level: "Beginner",
    minutes: 2,
    body: [
      "Want to know how fast your money will double? Divide 72 by your yearly return. At 12% return, money doubles in about 6 years. At 6%, it takes 12 years.",
      "The same rule works against you with inflation. At 6% inflation, the buying power of your cash halves in about 12 years. That is why idle money slowly becomes weaker money.",
      "Use this rule for quick mental math before any investment or loan decision.",
    ],
  },
  {
    title: "Emergency fund: invest only after this",
    level: "Beginner",
    minutes: 3,
    body: [
      "Before investing in the market, keep 3 to 6 months of your expenses in a savings account or a liquid fund. This is your emergency fund for job loss, medical needs, or sudden repairs.",
      "Without it, one bad month can force you to sell your investments at the worst time. With it, your investments get the time they need to grow.",
      "Build it slowly if needed, but build it first. It is the foundation every other investment stands on.",
    ],
  },
  {
    title: "Understanding risk and volatility",
    level: "Intermediate",
    minutes: 5,
    body: [
      "Volatility means how sharply prices swing up and down. Equity is volatile — falls of 10–20% in a year are normal, not a sign that something is broken.",
      "Risk is different. Real risk is permanently losing money or not reaching your goal. A volatile investment held for 10 years can be safer for a long-term goal than a stable one that barely beats inflation.",
      "Match the investment to the goal's timeline. Money needed within 2 years should not be in equity. Money for a goal 7+ years away usually should be.",
    ],
  },
  {
    title: "Gold and silver as investments",
    level: "Intermediate",
    minutes: 4,
    body: [
      "Gold has protected wealth for centuries. It usually does well when markets are scared or currencies weaken, which makes it a good diversifier — but it does not produce income like a business does.",
      "Silver is both a precious metal and an industrial metal, used in solar panels and electronics. That makes it more volatile than gold — bigger rises, bigger falls.",
      "Most advisors suggest keeping 5–10% of a portfolio in gold. Digital options like gold ETFs or sovereign gold bonds avoid making charges and storage worries of jewellery.",
    ],
  },
  {
    title: "Crypto basics: what to know before buying",
    level: "Intermediate",
    minutes: 5,
    body: [
      "Cryptocurrencies like Bitcoin and Ethereum are digital assets that run on blockchain networks. No government or company controls them, and their supply rules are written in code.",
      "Crypto is extremely volatile — 30–50% falls have happened many times. It can also rise very fast. That combination makes it speculation for most people, not a core investment.",
      "If you choose to buy, keep it a small part of your money, use a trusted exchange, enable two-factor authentication, and never invest money you cannot afford to lose completely.",
    ],
  },
  {
    title: "Tax basics every Indian investor should know",
    level: "Intermediate",
    minutes: 5,
    body: [
      "Equity mutual funds and shares held for more than 1 year attract long-term capital gains tax of 12.5% above ₹1.25 lakh of gains in a year. Sold within 1 year, short-term gains are taxed at 20%.",
      "Debt fund gains are taxed at your income tax slab rate, no matter how long you hold them. Interest from savings accounts and FDs is also taxed at your slab rate.",
      "Tax rules change in budgets, so treat this as a starting point and check the current rules before selling a large holding. This is education, not tax advice.",
    ],
  },
];

/* ---------- One lesson row ---------- */

function LessonRow({ lesson, index, open, onToggle }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="border-b border-border"
    >
      <button
        onClick={onToggle}
        className="group relative flex w-full items-center gap-5 px-2 py-7 text-left transition-all duration-300 hover:pl-5"
      >
        <div className="pointer-events-none absolute left-12 top-1/2 h-16 w-24 -translate-y-1/2 rounded-full bg-brand-green/20 opacity-0 blur-[45px] transition-opacity duration-500 group-hover:opacity-100" />

        <span className="relative font-mono text-sm text-muted-foreground">
          {String(index + 1).padStart(2, "0")}
        </span>

        <span className="relative min-w-0 flex-1">
          <span
            className={
              "block font-heading text-lg font-bold transition-colors group-hover:text-brand-green md:text-xl " +
              (open ? "text-brand-green" : "")
            }
          >
            {lesson.title}
          </span>
          <span className="mt-1 flex items-center gap-3 text-xs uppercase tracking-wider text-muted-foreground">
            <span className="text-brand-green">{lesson.level}</span>
            <span className="flex items-center gap-1 normal-case tracking-normal">
              <Clock className="h-3.5 w-3.5" /> {lesson.minutes} min read
            </span>
          </span>
        </span>

        <ChevronDown
          className={
            "relative h-6 w-6 shrink-0 text-muted-foreground transition-transform duration-300 " +
            (open ? "rotate-180 text-brand-green" : "")
          }
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="max-w-3xl space-y-4 px-2 pb-8 pl-12 pr-4 leading-relaxed text-muted-foreground md:pl-16">
              {lesson.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ---------- Knowledge Page ---------- */

export default function Knowledge() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20">
      <section className="relative py-12 md:py-16">
        <div className="pointer-events-none absolute -top-10 left-0 h-40 w-72 rounded-full bg-brand-green/15 blur-[80px]" />
        <p className="relative mb-2 text-xs uppercase tracking-widest text-brand-green">
          Learn
        </p>
        <h1 className="relative font-heading text-4xl font-extrabold tracking-tight md:text-6xl">
          Knowledge <span className="text-brand-green">Vault</span>
        </h1>
        <p className="relative mt-3 max-w-xl text-muted-foreground">
          Short, clear lessons on investing — no jargon, no noise. Tap any
          topic to read it right here.
        </p>
      </section>

      <section className="border-t border-border">
        {LESSONS.map((lesson, i) => (
          <LessonRow
            key={lesson.title}
            lesson={lesson}
            index={i}
            open={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
          />
        ))}
      </section>

      <p className="mt-10 border-t border-border pt-6 text-xs leading-relaxed text-muted-foreground">
        These lessons are for education only and are not financial advice.
        Markets carry risk — please do your own research or consult a
        SEBI-registered advisor before investing.
      </p>
    </div>
  );
}