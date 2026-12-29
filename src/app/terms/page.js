"use client";

import { motion } from "framer-motion";

const SECTIONS = [
  {
    title: "1. Acceptance of Terms",
    body: "By accessing or using Inrinvester, you agree to these Terms & Conditions. If you do not agree with any part of these terms, please do not use this website.",
  },
  {
    title: "2. Educational Purpose Only",
    body: "All content on Inrinvester — including posts, lessons, calculators, charts and market data — is provided for general education and information only. Nothing on this website is financial, investment, tax or legal advice, and nothing here is a recommendation to buy, sell or hold any security, cryptocurrency, metal or other asset.",
  },
  {
    title: "3. Not SEBI Registered",
    body: "Inrinvester is not registered with SEBI (Securities and Exchange Board of India) as an investment adviser or research analyst. We do not provide personalised investment advice, portfolio management, or guaranteed returns of any kind. Always consult a SEBI-registered investment adviser before making investment decisions.",
  },
  {
    title: "4. Market Data",
    body: "Live prices and charts shown on this website come from third-party public data sources. This data may be delayed, incomplete or inaccurate at times. Inrinvester does not guarantee the accuracy, completeness or timeliness of any market data and is not responsible for decisions made based on it.",
  },
  {
    title: "5. Calculators and Tools",
    body: "Our SIP, EMI, Lumpsum and Inflation calculators produce estimates based on the values you enter and standard mathematical formulas. Actual returns, interest and inflation will differ from these estimates. Past performance and assumed growth rates do not guarantee future results.",
  },
  {
    title: "6. Your Responsibility",
    body: "You are solely responsible for your own investment and financial decisions. Investing in markets, cryptocurrency and commodities involves risk, including possible loss of your invested capital. Inrinvester, its owner and contributors will not be liable for any loss or damage arising from your use of this website or reliance on its content.",
  },
  {
    title: "7. User Content and Accounts",
    body: "Admin access to this website is restricted to the site owner. If you are given any account access, you are responsible for keeping your login details safe and for all activity under your account. Misuse of the admin area, including unauthorised access attempts, is strictly prohibited.",
  },
  {
    title: "8. Intellectual Property",
    body: "The Inrinvester name, logo, design, original posts and lessons on this website belong to Inrinvester unless stated otherwise. You may share links to our posts, but you may not copy, republish or sell our content without written permission.",
  },
  {
    title: "9. Third-Party Links and Services",
    body: "This website may link to or load data from third-party services such as market data providers and image hosts. We do not control those services and are not responsible for their content, availability or privacy practices.",
  },
  {
    title: "10. Acceptable Use",
    body: "You agree not to misuse this website, including attempting to hack, scrape excessively, disrupt the service, upload harmful content, or use the website for any unlawful purpose.",
  },
  {
    title: "11. Changes to These Terms",
    body: "We may update these Terms & Conditions at any time. Changes take effect when posted on this page. Continued use of the website after changes means you accept the updated terms.",
  },
  {
    title: "12. Governing Law",
    body: "These terms are governed by the laws of India. Any disputes relating to this website will be subject to the jurisdiction of the courts in India.",
  },
  {
    title: "13. Contact",
    body: "If you have any questions about these Terms & Conditions, you can reach us through the contact details provided on this website.",
  },
];

export default function Terms() {
  return (
    <div className="relative mx-auto w-full max-w-3xl px-4 pb-20">
      <div className="pointer-events-none absolute -top-10 left-0 h-40 w-72 rounded-full bg-brand-green/15 blur-[80px]" />

      <section className="relative py-12 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-2 text-xs uppercase tracking-widest text-brand-green">
            Legal
          </p>
          <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            Terms & <span className="text-brand-green">Conditions</span>
          </h1>
          <p className="mt-5 text-muted-foreground">
            Last updated: 29 December 2026
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Please read these terms carefully before using Inrinvester. They
            explain what this website is, what it is not, and the rules for
            using it.
          </p>
        </motion.div>
      </section>

      <section className="relative">
        {SECTIONS.map((section, i) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            className="group border-t border-border px-2 py-8 transition-colors duration-300 last:border-b hover:border-brand-green/60"
          >
            <h2 className="mb-3 font-heading text-xl font-bold transition-colors group-hover:text-brand-green">
              {section.title}
            </h2>
            <p className="leading-[1.85] text-foreground/85">
              {section.body}
            </p>
          </motion.div>
        ))}
      </section>
    </div>
  );
}