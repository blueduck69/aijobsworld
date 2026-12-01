import type { Job } from "../data/jobs";

export function formatSalary(job: Job): string {
  return `$${job.salaryMin}k–$${job.salaryMax}k`;
}

export function formatPosted(days: number): string {
  if (days === 0) return "Posted today";
  if (days === 1) return "Posted yesterday";
  return `Posted ${days} days ago`;
}
