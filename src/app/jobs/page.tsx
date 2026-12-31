import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { Hero, SectionHeading, CtaBand, Breadcrumbs } from "@/components/Sections";
import { SITE } from "@/lib/site";
import { liveJobs, jobLocationLabel, jobProfessionLabel, jobSettingLabel } from "@/lib/jobs";
import { longDate } from "@/lib/format";
import { jobDisciplines } from "@/lib/job-filters";
import { JobFilters } from "@/components/JobFilters";
import states from "../../../data/licensure.json";

export const metadata: Metadata = {
  title: "Open Healthcare Jobs",
  description:
    "Current healthcare openings represented by APT Recruiting, including physical therapy, occupational therapy, speech-language pathology, audiology and physician roles. Confidential and free to candidates.",
  alternates: { canonical: "/jobs/" },
};

export default function JobsIndexPage() {
  const jobs = [...liveJobs()].sort((a, b) => b.datePosted.localeCompare(a.datePosted));

  return (
    <>
      <Hero
        eyebrow="Open roles"
        title="Healthcare jobs for clinicians."
        primary={{ href: "/job-seekers/", label: "Send us your resume" }}
        secondary={{ href: "/contact/hire/", label: "Post a role with us" }}
      >
        Every role below is active and accepting qualified candidates. Most of the searches we run
        are confidential and never appear here. Checking an offer?{" "}
        <Link href="/salary/" className="font-semibold underline">
          See therapy salaries by state
        </Link>
        .
      </Hero>

      <section className="py-20">
        <Container>
          {jobs.length === 0 ? (
            <div className="max-w-2xl">
              <SectionHeading eyebrow="Right now" title="No public listings at the moment.">
                That does not mean nothing is open. Tell us the discipline, the setting and where
                you want to work and we will match you against the searches we are running quietly.
              </SectionHeading>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/job-seekers/" className="rounded-md bg-teal-500 px-6 py-3 text-center font-semibold text-white hover:bg-teal-600">
                  I&apos;m a therapist looking
                </Link>
                <Link href="/contact/hire/" className="rounded-md border border-mist px-6 py-3 text-center font-semibold text-navy-600 hover:border-teal-400">
                  I&apos;m hiring
                </Link>
              </div>
            </div>
          ) : (
            <JobFilters states={[...states.map(({ abbr, state }) => ({ code: abbr, name: state })), ...(jobs.some((job) => job.state === "VI") ? [{ code: "VI", name: "U.S. Virgin Islands" }] : [])].sort((a, b) => a.name.localeCompare(b.name))} jobs={jobs.map((job) => ({
              slug: job.slug,
              title: job.title,
              profession: jobProfessionLabel(job),
              setting: jobSettingLabel(job),
              date: longDate(job.datePosted),
              location: jobLocationLabel(job),
              state: job.state,
              remote: !!job.remote,
              nationwide: job.remote && job.remoteApplicantLocationRequirements?.["@type"] === "Country" || false,
              disciplines: jobDisciplines(job),
            }))} />
          )}
        </Container>
      </section>

      <CtaBand title="Want the roles that never get posted?" body="Send a resume and a few lines on the setting and market you want. Everything stays confidential." label="Start a confidential conversation" href="/job-seekers/" />

      <Breadcrumbs
        items={[
          { name: "Home", href: `${SITE.url}/` },
          { name: "Open Roles", href: `${SITE.url}/jobs/` },
        ]}
      />
    </>
  );
}
