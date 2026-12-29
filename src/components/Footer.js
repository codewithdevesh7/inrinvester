import Link from "next/link";

// Footer ke links — naya link add karna ho to bas yahan badhao
const TOOL_LINKS = [
  { label: "SIP Calculator", href: "/tools/sip-calculator" },
  { label: "EMI Planner", href: "/tools/emi-calculator" },
  { label: "Lumpsum Growth", href: "/tools/lumpsum" },
  { label: "Inflation Impact", href: "/tools/inflation" },
];

const LEGAL_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
];

function FooterLinks({ title, links }) {
  return (
    <div>
      <h4 className="mb-4 font-heading font-bold">{title}</h4>
      <ul className="space-y-2 text-sm text-muted-foreground">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="transition-colors hover:text-brand-green"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto w-full border-t border-border bg-surface-1 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Logo aur chhota sa intro */}
          <div className="md:col-span-2">
            <Link
              href="/"
              className="mb-4 inline-block font-heading text-2xl font-bold tracking-tight"
            >
              IN₹<span className="text-brand-green">invester</span>
            </Link>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Equipping the modern Indian retail investor with real-time data,
              beautiful tools, and curated news. Built for absolute clarity.
            </p>
          </div>

          <FooterLinks title="Tools" links={TOOL_LINKS} />
          <FooterLinks title="Legal & About" links={LEGAL_LINKS} />
        </div>

        {/* Neeche wali line */}
        <div className="mt-12 flex flex-col items-center justify-between border-t border-border pt-8 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} IN₹invester. All rights reserved.</p>
          <p className="mt-2 md:mt-0">
            Not SEBI Registered. For Educational Purposes Only.
          </p>
        </div>
      </div>
    </footer>
  );
}