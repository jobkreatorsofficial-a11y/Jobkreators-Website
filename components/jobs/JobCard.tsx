import Link from "next/link";
import { MapPin, Briefcase, ArrowUpRight, Clock } from "lucide-react";
import type { Job } from "@/lib/schema";
import {
  formatSalary,
  formatExperience,
  formatAgeRange,
  formatDate,
  cityLabel,
  citiesLabel,
  departmentLabel,
  jobTypeLabel,
} from "@/lib/jobs";

/**
 * JobCard — the listing + related-jobs card. Plain (server-renderable) component;
 * the whole card is a link to the role detail.
 */
export default function JobCard({ job }: { job: Job }) {
  const age = formatAgeRange(job.minAge, job.maxAge);
  return (
    <Link
      href={`/jobs/${job.slug}`}
      className="group/card flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition duration-[var(--duration-base)] ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-accent hover:shadow-[var(--shadow-lg),var(--shadow-glow-accent)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-h4 font-semibold text-text transition-colors duration-[var(--duration-base)] group-hover/card:text-accent">
            {job.title}
          </h3>
          <p className="mt-0.5 text-body-sm text-text-muted">{job.company}</p>
        </div>
        <ArrowUpRight
          size={18}
          className="mt-1 shrink-0 text-text-subtle transition duration-[var(--duration-base)] ease-[var(--ease-out-expo)] group-hover/card:-translate-y-1 group-hover/card:translate-x-1 group-hover/card:text-accent motion-reduce:transition-none motion-reduce:group-hover/card:translate-x-0 motion-reduce:group-hover/card:translate-y-0"
          aria-hidden
        />
      </div>

      <div className="mb-4 flex flex-wrap gap-x-4 gap-y-1.5 text-body-sm text-text-muted">
        <span
          className="inline-flex items-center gap-1.5"
          title={job.cities.length > 2 ? job.cities.map(cityLabel).join(", ") : undefined}
        >
          <MapPin size={14} className="text-text-subtle" aria-hidden />
          {citiesLabel(job.cities)}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Briefcase size={14} className="text-text-subtle" aria-hidden />
          {formatExperience(job.minYears, job.maxYears)}
        </span>
      </div>

      <div className="mb-5">
        <p className="text-h4 font-bold text-accent">
          {formatSalary(job.minSalaryLpa, job.maxSalaryLpa)}
        </p>
        {age && <p className="mt-0.5 text-body-sm text-text-muted">Age: {age}</p>}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-2">
        {/* Department + type tags warm with the card, not on their own hover —
            the whole card is one target. */}
        <span className="rounded-full border border-border bg-surface-2 px-3 py-1 text-caption text-text-muted transition-colors duration-[var(--duration-base)] group-hover/card:border-border-strong group-hover/card:text-text">
          {departmentLabel(job.department)}
        </span>
        <span className="rounded-full border border-border bg-surface-2 px-3 py-1 text-caption text-text-muted transition-colors duration-[var(--duration-base)] group-hover/card:border-border-strong group-hover/card:text-text">
          {jobTypeLabel(job.type)}
        </span>
        <span className="ml-auto inline-flex items-center gap-1 text-caption text-text-subtle">
          <Clock size={12} aria-hidden />
          {formatDate(job.postedAt)}
        </span>
      </div>
    </Link>
  );
}
