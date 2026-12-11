import Link from "next/link";
import { Download, ExternalLink } from "lucide-react";

export default function ResourcesPage() {
  return (
    <section className="min-h-[65vh] bg-[#f5f8fc] px-5 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#e23b58]">
          Resources
        </p>
        <h1 className="mt-2 text-4xl font-bold text-[#00418d] sm:text-5xl">
          SkillKwiz information
        </h1>
        <p className="mt-4 max-w-2xl leading-7 text-slate-700">
          Download a short overview of the SkillKwiz assessment approach, or
          visit the published website for current company information.
        </p>

        <div className="mt-9 grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-[#00418d]">
              SkillKwiz overview
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              A plain-text summary of the assessment and hiring information
              presented on this website.
            </p>
            <a
              href="/resources/skillkwiz-overview.txt"
              download="SkillKwiz-Overview.txt"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#00418d] px-5 font-semibold text-white transition-colors hover:bg-[#00336f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00418d]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download overview
            </a>
          </article>

          <article className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-[#00418d]">
              Sample assessment report
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              A CSV sample marked as demonstration data. It contains no real
              candidate or confidential assessment information.
            </p>
            <a
              href="/resources/sample-assessment-report.csv"
              download="SkillKwiz-Demo-Assessment-Report.csv"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#00418d] px-5 font-semibold text-white transition-colors hover:bg-[#00336f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00418d]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download sample report
            </a>
          </article>

          <article className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-[#00418d]">
              Published SkillKwiz website
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              Visit SkillKwiz for the latest public information and resources.
            </p>
            <Link
              href="https://skillkwiz.com/"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#00418d] px-5 font-semibold text-[#00418d] transition-colors hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00418d]"
            >
              Visit skillkwiz.com
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
