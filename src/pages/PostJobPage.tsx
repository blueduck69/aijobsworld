import { useState } from "react";
import { Link } from "react-router-dom";
import { categories, seniorities } from "../data/jobs";

const fieldClass = "w-full border-2 border-ink bg-card px-3 py-2 text-sm placeholder:text-muted/70";
const labelClass = "block text-sm font-semibold";

export default function PostJobPage() {
  const [submittedTitle, setSubmittedTitle] = useState<string | null>(null);

  return (
    <div className="mx-auto max-w-3xl px-5 py-10">
      <h1 className="font-display text-[clamp(2rem,5vw,3rem)] leading-none tracking-tight">
        Post a role
      </h1>
      <p className="mt-4 max-w-xl leading-relaxed text-muted">
        Tell candidates what the job actually is: the work, the level, the money. Postings with a
        salary range get roughly twice the applications.
      </p>

      <p className="mt-6 border-2 border-ink bg-highlight p-4 text-sm leading-relaxed">
        Preview form: nothing is submitted or stored yet. A real post would go to the jobs backend.
      </p>

      {submittedTitle ? (
        <div className="mt-8 border-2 border-ink bg-card p-6 shadow-hard">
          <p className="font-display text-xl">“{submittedTitle}” is ready to publish</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            The form validated cleanly, but this demo board has no backend, so the role was not
            published. Wire up an API or database to save postings to the board.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setSubmittedTitle(null)}
              className="border-2 border-ink bg-brand px-4 py-2 text-sm font-bold text-white shadow-hard-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
            >
              Edit the posting
            </button>
            <Link
              to="/"
              className="border-2 border-ink px-4 py-2 text-sm font-semibold transition-colors hover:bg-card"
            >
              Back to the board
            </Link>
          </div>
        </div>
      ) : (
        <form
          className="mt-8 space-y-5 border-2 border-ink bg-card p-6"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            setSubmittedTitle(String(data.get("title") ?? "Untitled role"));
          }}
        >
          <div>
            <label htmlFor="title" className={labelClass}>
              Role title
            </label>
            <input
              id="title"
              name="title"
              required
              placeholder="Senior ML Engineer"
              className={`mt-1.5 ${fieldClass}`}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="company" className={labelClass}>
                Company
              </label>
              <input
                id="company"
                name="company"
                required
                placeholder="Northwind AI"
                className={`mt-1.5 ${fieldClass}`}
              />
            </div>
            <div>
              <label htmlFor="location" className={labelClass}>
                Location
              </label>
              <input
                id="location"
                name="location"
                required
                placeholder="Remote (Europe)"
                className={`mt-1.5 ${fieldClass}`}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <label htmlFor="workplace" className={labelClass}>
                Workplace
              </label>
              <select id="workplace" name="workplace" className={`mt-1.5 ${fieldClass}`}>
                <option>Remote</option>
                <option>Hybrid</option>
                <option>On-site</option>
              </select>
            </div>
            <div>
              <label htmlFor="seniority" className={labelClass}>
                Level
              </label>
              <select id="seniority" name="seniority" className={`mt-1.5 ${fieldClass}`}>
                {seniorities.map((level) => (
                  <option key={level}>{level}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="category" className={labelClass}>
                Discipline
              </label>
              <select id="category" name="category" className={`mt-1.5 ${fieldClass}`}>
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="salaryMin" className={labelClass}>
                Salary from (thousands)
              </label>
              <input
                id="salaryMin"
                name="salaryMin"
                type="number"
                min={0}
                required
                placeholder="120"
                className={`mt-1.5 ${fieldClass}`}
              />
            </div>
            <div>
              <label htmlFor="salaryMax" className={labelClass}>
                Salary to (thousands)
              </label>
              <input
                id="salaryMax"
                name="salaryMax"
                type="number"
                min={0}
                required
                placeholder="160"
                className={`mt-1.5 ${fieldClass}`}
              />
            </div>
          </div>

          <div>
            <label htmlFor="description" className={labelClass}>
              About the role
            </label>
            <textarea
              id="description"
              name="description"
              required
              rows={6}
              placeholder="What the team builds, what the person will own, and what success looks like after six months."
              className={`mt-1.5 ${fieldClass}`}
            />
          </div>

          <div>
            <label htmlFor="email" className={labelClass}>
              Contact email for applications
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="jobs@yourcompany.com"
              className={`mt-1.5 ${fieldClass}`}
            />
          </div>

          <button
            type="submit"
            className="border-2 border-ink bg-highlight px-5 py-2.5 font-bold tracking-[0.06em] text-ink uppercase shadow-hard-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
          >
            Publish role
          </button>
        </form>
      )}
    </div>
  );
}
