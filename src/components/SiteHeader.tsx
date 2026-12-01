import { Link, NavLink } from "react-router-dom";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b-2 border-ink bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link to="/" className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center border-2 border-ink bg-brand font-display text-[11px] leading-none text-white"
          >
            AI
          </span>
          <span className="font-display text-[15px] leading-none tracking-tight sm:text-base">
            AI Jobs World
          </span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-4">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `px-2 py-1.5 text-sm font-medium transition-colors hover:text-brand ${
                isActive ? "text-brand underline decoration-2 underline-offset-4" : "text-ink"
              }`
            }
          >
            Find jobs
          </NavLink>
          <Link
            to="/post"
            className="border-2 border-ink bg-flame px-3 py-1.5 text-sm font-semibold text-white shadow-hard-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
          >
            Post a job
          </Link>
        </nav>
      </div>
    </header>
  );
}
