import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center">
      <p className="inline-block bg-highlight px-2 font-hand text-3xl text-ink">
        nothing pinned here
      </p>
      <h1 className="mt-2 font-display text-[clamp(2.5rem,8vw,4.5rem)] leading-none tracking-tight">
        404
      </h1>
      <p className="mx-auto mt-5 max-w-md text-muted">
        This role has probably been filled or the link is out of date. The rest of the board is
        still open.
      </p>
      <Link
        to="/"
        className="mt-8 inline-block border-2 border-ink bg-brand px-5 py-2.5 font-semibold text-white shadow-hard-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
      >
        Browse open roles
      </Link>
    </div>
  );
}
