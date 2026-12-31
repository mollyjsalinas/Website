"use client";

import Link from "next/link";
import { useState } from "react";
import { DISCIPLINES } from "@/lib/job-filters";

export type FilterableJob = {
  slug: string;
  title: string;
  profession: string;
  setting: string;
  date: string;
  location: string;
  state: string;
  remote: boolean;
  nationwide: boolean;
  disciplines: string[];
};

export function JobFilters({ jobs, states }: { jobs: FilterableJob[]; states: { code: string; name: string }[] }) {
  const [discipline, setDiscipline] = useState("");
  const [location, setLocation] = useState("");
  const availableDisciplines = DISCIPLINES.filter(([key]) => jobs.some((job) => job.disciplines.includes(key)));
  const filtered = jobs.filter((job) =>
    (!discipline || job.disciplines.includes(discipline)) &&
    (!location || (location === "remote" ? job.remote : job.state === location || (job.nationwide && location !== "VI")))
  );

  return (
    <div className="max-w-3xl">
      <div className="mb-8 rounded-lg border border-mist bg-white p-5 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="job-discipline" className="mb-2 block text-sm font-semibold text-navy-600">Discipline</label>
            <select id="job-discipline" value={discipline} onChange={(event) => setDiscipline(event.target.value)} className="w-full rounded-md border border-mist bg-white px-3 py-3 text-navy-600">
              <option value="">All disciplines</option>
              {availableDisciplines.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="job-location" className="mb-2 block text-sm font-semibold text-navy-600">Location or remote</label>
            <select id="job-location" value={location} onChange={(event) => setLocation(event.target.value)} className="w-full rounded-md border border-mist bg-white px-3 py-3 text-navy-600">
              <option value="">All locations</option>
              {jobs.some((job) => job.remote) && <option value="remote">Remote</option>}
              {states.map(({ code, name }) => <option key={code} value={code}>{name}</option>)}
            </select>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="text-sm text-body">{filtered.length} {filtered.length === 1 ? "job" : "jobs"} found</p>
          {(discipline || location) && <button type="button" onClick={() => { setDiscipline(""); setLocation(""); }} className="text-sm font-semibold text-teal-600 underline hover:text-teal-700">Clear filters</button>}
        </div>
      </div>
      {filtered.length ? (
        <div className="space-y-6">
          {filtered.map((job) => (
            <article key={job.slug} className="rounded-lg border border-mist bg-white p-6 shadow-sm">
              <p className="text-sm text-body">{job.profession} · {job.setting} · posted {job.date}</p>
              <h2 className="mt-1 font-heading text-xl font-semibold text-navy-600">
                <Link href={`/jobs/${job.slug}/`} className="hover:text-teal-600">{job.title}</Link>
              </h2>
              <p className="mt-1 text-body">{job.location}</p>
            </article>
          ))}
        </div>
      ) : (
        <p className="rounded-lg border border-mist bg-white p-6 text-body">No jobs match these filters right now. Try another selection or <Link href="/job-seekers/" className="font-semibold text-teal-600 underline">send us your resume</Link> to hear about other opportunities.</p>
      )}
    </div>
  );
}
