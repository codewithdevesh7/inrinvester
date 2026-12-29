"use client";

import { motion } from "framer-motion";

const SECTIONS = [
  {
    title: "1. Information We Collect",
    body: "Inrinvester is designed to collect as little information as possible. Browsing the website, using the calculators and reading posts does not require an account, and we do not ask visitors for their name, phone number or financial details. If you subscribe to our newsletter, we collect only the email address you enter.",
  },
  {
    title: "2. Watchlist Stored on Your Device",
    body: "When you star assets on the Dashboard, your watchlist is saved only in your own browser using local storage. This data never leaves your device, is not sent to our servers, and you can remove it at any time by clearing your browser data.",
  },
  {
    title: "3. Admin Account Data",
    body: "The admin login is used only by the site owner to publish and manage posts. Login is handled securely through Supabase Authentication. We never see or store the admin password in plain text, and visitors cannot create accounts on this website.",
  },
  {
    title: "4. Posts and Images",
    body: "Posts and images published through the admin panel are stored in our Supabase database and storage so they can be shown publicly on the website. Only the site owner can create, edit or delete this content.",
  },
  {
    title: "5. Market Data Services",
    body: "Live prices and charts are loaded in your browser directly from third-party public data providers such as Binance, Bybit and currency rate services. When your browser contacts those services, they may receive standard technical information like your IP address, under their own privacy policies. We do not send them any of your personal information.",
  },
  {
    title: "6. Cookies and Local Storage",
    body: "We do not use advertising or tracking cookies. The website uses browser local storage only for functional purposes, such as remembering your watchlist and keeping the admin logged in. You can clear this data from your browser settings at any time.",
  },
  {
    title: "7. How We Use Information",
    body: "Any information we hold is used only to run the website: showing posts, keeping the admin panel secure, and sending the newsletter if you subscribed. We do not sell, rent or trade your personal information to anyone.",
  },
  {
    title: "8. Data Security",
    body: "We use reputable services with encryption in transit and access controls to protect stored data. Database rules ensure that only the logged-in admin can write or delete posts, while visitors can only read published content. No system is completely secure, but we take reasonable steps to protect the data we hold.",
  },
  {
    title: "9. Children's Privacy",
    body: "Inrinvester is an educational finance website intended for adults. We do not knowingly collect personal information from children under 18. If you believe a child has provided us information, contact us and we will delete it.",
  },
  {
    title: "10. Your Rights",
    body: "You may ask us what personal information we hold about you, request correction, or request deletion — for example, removing your email from the newsletter. Contact us through the details provided on this website and we will respond within a reasonable time.",
  },
  {
    title: "11. Changes to This Policy",
    body: "We may update this Privacy Policy as the website grows. Changes take effect when posted on this page, and the 'Last updated' date will be revised.",
  },
  {
    title: "12. Contact",
    body: "If you have any questions about this Privacy Policy or your data, you can reach us through the contact details provided on this website.",
  },
];

export default function Privacy() {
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
            Privacy <span className="text-brand-green">Policy</span>
          </h1>
          <p className="mt-5 text-muted-foreground">
            Last updated: 29 December 2026
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Your privacy matters. This policy explains, in plain English, what
            information Inrinvester collects, why, and the choices you have.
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