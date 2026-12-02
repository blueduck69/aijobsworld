import { Link } from "react-router-dom";

export default function SiteFooter() {
  return (
    <footer className="mt-16 border-t-2 border-ink bg-card">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="grid gap-8 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-lg leading-none tracking-tight">AI Jobs World</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              A job board for AI, machine learning and generative AI work. Real roles, clear
              salaries, no recruiter spam.
            </p>
            <p className="mt-4 inline-block bg-highlight px-1.5 font-hand text-xl text-ink">
              built for people who ship
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold">Candidates</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>
                <Link to="/" className="hover:text-brand">
                  Browse open roles
                </Link>
              </li>
              <li>
                <Link to="/post" className="hover:text-brand">
                  Hire on the board
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold">Teams</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>
                <Link to="/post" className="hover:text-brand">
                  Post a role
                </Link>
              </li>
              <li>
                <a href="mailto:hello@aijobsworld.example" className="hover:text-brand">
                  hello@aijobsworld.example
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-10 border-t-2 border-line pt-5 text-xs text-muted">
          Demo board running on local sample data. The roles, companies and salaries here are
          fictional.
        </p>
      </div>
    </footer>
  );
}
