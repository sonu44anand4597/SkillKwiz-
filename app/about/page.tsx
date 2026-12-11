import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, Target } from "lucide-react";
import VideoShowcase from "@/components/video-showcase";

const principles = [
  {
    title: "Our Vision",
    image: "/images/aboutpage/eye.gif",
    icon: Eye,
    description:
      "We envision a future where skill assessments help companies hire and develop talent using data.",
  },
  {
    title: "Our Mission",
    image: "/images/aboutpage/mission.gif",
    icon: Target,
    description:
      "We empower organizations with data-driven skill assessments that remove bias and streamline technical hiring.",
  },
  {
    title: "Our Purpose",
    image: "/images/aboutpage/purpose.gif",
    icon: Heart,
    description:
      "SkillKwiz has a single purpose: to create stakeholder value by delivering verified skill testing solutions.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#00418d] text-white">
        <div className="absolute inset-0 bg-[url('/images/aboutpage/3d-render-low-poly-network-communications-background-with-plexus-design%201.png')] bg-cover bg-center opacity-30" />
        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <p className="mb-3 text-center text-sm font-semibold uppercase tracking-[0.16em] text-[#f6c648]">
            About SkillKwiz
          </p>
          <h1 className="mx-auto max-w-3xl text-center text-4xl font-bold leading-tight sm:text-5xl">
            ELEVATE YOUR BUSINESS
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-center text-base leading-7 text-blue-50 sm:text-lg">
            Skill Assessments Done With The Utmost Knowledge, Integrity, Trust,
            Respect And Security. Our Objective Is To Provide You With Accurate
            Insights Into The Skill Levels Of Your Current And Prospective
            Workforce.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/services"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#f73e5d] px-7 font-semibold text-white transition-colors hover:bg-[#df2e4d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f8fc] py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:px-8 md:grid-cols-3">
          {principles.map((principle) => (
            <article
              key={principle.title}
              className="flex h-full flex-col items-center rounded-2xl bg-white p-7 text-center shadow-sm transition-shadow hover:shadow-md"
            >
              <Image
                src={principle.image}
                alt=""
                width={120}
                height={120}
                className="mb-4 h-24 w-24 object-contain motion-reduce:hidden"
                aria-hidden="true"
              />
              <principle.icon className="mb-4 hidden h-20 w-20 text-[#00418d] motion-reduce:block" aria-hidden="true" strokeWidth={1.6} />
              <h2 className="text-xl font-bold text-[#00418d]">
                {principle.title}
              </h2>
              <p className="mt-3 leading-7 text-slate-700">
                {principle.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#e23b58]">
              About Us
            </p>
            <h2 className="text-3xl font-bold text-[#00418d] sm:text-4xl">
              Who We Are?
            </h2>
            <p className="mt-5 leading-7 text-slate-700">
              We are your partner in skill assessment. Our expertise lies in
              assessing skill levels in people and quantifying them with
              precision. SkillKwiz helps enterprises strengthen talent
              acquisition with quantitative skill assessment and supports
              knowledge workers in realizing their career potential.
            </p>
            <p className="mt-4 leading-7 text-slate-700">
              SkillKwiz also helps knowledge workers assess their skills and
              better understand their career potential. The company&apos;s
              purpose is to create stakeholder value through services centered
              on talent assessment.
            </p>
          </div>
          <div className="mx-auto w-full max-w-[500px] overflow-hidden rounded-2xl bg-[#f5f8fc] p-3 shadow-sm">
            <Image
              src="/images/aboutpage/aboutus_whoweare.png"
              alt="Colleagues working together"
              width={579}
              height={588}
              sizes="(max-width: 768px) 90vw, 40vw"
              className="h-auto w-full rounded-xl object-contain"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#f5f8fc] py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 md:grid-cols-[0.7fr_1.3fr]">
          <div className="mx-auto max-w-sm overflow-hidden rounded-2xl bg-white p-3 shadow-sm">
            <Image
              src="/images/aboutpage/Venugopal.png"
              alt="Venugopal B A, Founder and CEO of SkillKwiz"
              width={453}
              height={399}
              sizes="(max-width: 768px) 80vw, 30vw"
              className="h-auto w-full rounded-xl object-cover"
            />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#e23b58]">
              The Team
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#00418d] sm:text-4xl">
              Venugopal B A
            </h2>
            <p className="mt-1 font-medium text-slate-600">Founder and CEO</p>
            <p className="mt-5 leading-7 text-slate-700">
              Venugopal B A is a technology industry executive whose experience
              in operating technology services firms shaped SkillKwiz&apos;s
              focus on assessing people&apos;s skills in a scientific and
              quantitative way. He leads the company&apos;s strategy and
              operations.
            </p>
          </div>
        </div>
      </section>

      <VideoShowcase
        source="/images/aboutpage/about_video.mp4"
        poster="/images/aboutpage/about_video.png"
      />
    </>
  );
}
