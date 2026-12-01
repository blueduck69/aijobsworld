import { Link } from "react-router-dom";
import type { Job } from "../data/jobs";
import { formatPosted, formatSalary } from "../lib/format";

type JobCardProps = {
  job: Job;
};

export default function JobCard({ job }: JobCardProps) {
  return (
    <Link
      to={`/jobs/${job.id}`}
      className="group flex flex-col gap-3 border-2 border-ink bg-card p-4 transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-hard-sm sm:flex-row sm:items-start sm:gap-4 sm:p-5"
    >
      <span
        aria-hidden="true"
        className="hidden size-11 shrink-0 place-items-center border-2 border-ink font-display text-xs leading-none text-white sm:grid"
        style={{ backgroundColor: job.brandColor }}
      >
        {job.initials}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-lg leading-tight font-semibold group-hover:text-brand">{job.title}</h3>
          <p className="text-sm font-semibold tabular-nums">{formatSalary(job)}</p>
        </div>

        <p className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-muted">
          <span>{job.company}</span>
          <span aria-hidden="true" className="h-3 border-l border-line" />
          <span>{job.location}</span>
        </p>

        <ul className="mt-3 flex flex-wrap gap-1.5">
          {job.tags.map((tag) => (
            <li
              key={tag}
              className="border border-line bg-paper px-2 py-0.5 text-xs text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex shrink-0 flex-row items-center gap-2 sm:flex-col sm:items-end sm:justify-between sm:gap-6 sm:self-stretch">
        <span className="border-2 border-ink px-2 py-0.5 text-xs font-semibold">
          {job.workplace}
        </span>
        <span className="text-xs text-muted">{formatPosted(job.postedDaysAgo)}</span>
      </div>
    </Link>
  );
}
