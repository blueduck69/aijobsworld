import { Link } from "react-router-dom";

type FooterLink = { label: string; to: string; external?: boolean };

const talentLinks: FooterLink[] = [
  { label: "Browse jobs", to: "/" },
  { label: "Remote AI jobs", to: "/" },
  { label: "Salary guide", to: "/" },
  { label: "Featured roles", to: "/" },
];

const companyLinks: FooterLink[] = [
  { label: "Post a job", to: "/post" },
  { label: "Pricing", to: "/post" },
  { label: "Featured slots", to: "/post" },
  { label: "Employer brand", to: "/post" },
];

const siteLinks: FooterLink[] = [
  { label: "About", to: "/" },
  { label: "Contact", to: "mailto:hello@aijobsworld.example", external: true },
  { label: "Privacy", to: "/" },
  { label: "Terms", to: "/" },
  { label: "Admin", to: "/" },
];

function FooterColumn({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div>
      <p className="text-[11px] font-bold tracking-[0.16em] text-highlight uppercase">{title}</p>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((link) => (
          <li key={link.label}>
            {link.external ? (
              <a href={link.to} className="text-white/80 transition-colors hover:text-highlight">
                {link.label}
              </a>
            ) : (
              <Link
                to={link.to}
                className="text-white/80 transition-colors hover:text-highlight"
              >
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SiteFooter() {
  return (
    <footer className="mt-16 border-t-2 border-ink bg-ink text-white">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-10 md:grid-cols-[1.7fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="grid size-10 place-items-center rounded-full border-2 border-highlight bg-brand font-display text-[11px] leading-none text-white"
              >
                AI
              </span>
              <span className="font-display text-base leading-none tracking-tight">
                AI JOBS<span className="text-highlight">WORLD</span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">
              The global jobs board for AI, machine learning and generative AI careers.
            </p>
          </div>

          <FooterColumn title="For talent" links={talentLinks} />
          <FooterColumn title="For companies" links={companyLinks} />
          <FooterColumn title="Company" links={siteLinks} />
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 AI Jobs World. Built for AI &amp; ML builders worldwide.</p>
          <p className="tracking-[0.06em] text-white/70">AI JOBSWORLD — aijobsworld.com</p>
        </div>
      </div>
    </footer>
  );
}
