import Image from "next/image";
import Link from "next/link";
import { BookOpen, BadgeDollarSign, ShieldCheck } from "lucide-react";

const features = [
  {
    title: "Skill Library",
    icon: BookOpen,
    description:
      "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
  },
  {
    title: "Secure Testing",
    icon: ShieldCheck,
    description:
      "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition, security numbers, which are then periodically validated throughout the test.",
  },
  {
    title: "Flexible Pricing",
    icon: BadgeDollarSign,
    description:
      "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#073875] py-14 text-white sm:py-20">
      <div className="absolute inset-0 -z-10 opacity-20">
        <Image
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          aria-hidden="true"
        />
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className="text-center text-3xl font-bold sm:text-4xl">
          Why Choose Skill Kwiz ?
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-center leading-7 text-blue-50">
          Discover our unique value propositions designed to enhance your
          recruitment strategy. Experience the difference SkillKwiz can make
          in your organization.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="flex h-full flex-col items-center rounded-2xl bg-white p-6 text-center text-slate-800 shadow-lg transition-transform hover:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#e7f2ff] text-[#00418d]" aria-hidden="true">
                <feature.icon className="h-10 w-10" strokeWidth={1.8} />
              </div>
              <h3 className="mt-4 text-xl font-bold text-[#00418d]">
                {feature.title}
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                {feature.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-3xl text-center">
          <h3 className="text-2xl font-bold sm:text-3xl">
            Join the Talent Revolution
          </h3>
          <p className="mx-auto mt-3 max-w-2xl leading-7 text-blue-50">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[#f6c648] px-7 font-semibold text-[#163350] transition-colors hover:bg-[#ffda68] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
