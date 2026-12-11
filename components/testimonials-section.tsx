import Link from "next/link";
import { Mail } from "lucide-react";

export default function TestimonialsSection() {
  return (
    <section className="bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="rounded-2xl border border-blue-100 bg-[#f5f8fc] px-6 py-10 text-center sm:px-12">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#e23b58]">
            SkillKwiz
          </p>
          <h2 className="mt-2 text-3xl font-bold text-[#00418d] sm:text-4xl">
            Talk to our team
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-700">
            Contact SkillKwiz to discuss your skill assessment and hiring needs.
          </p>
          <Link
            href="mailto:info@skillkwiz.com"
            className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#00418d] px-7 font-semibold text-white transition-colors hover:bg-[#00336f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00418d]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Contact SkillKwiz
          </Link>
        </div>
      </div>
    </section>
  );
}
