import Image from "next/image";
import AuthForm from "@/components/auth-form";

export default function LoginSection() {
  return (
    <section id="sign-in" className="bg-[#f5f8fc] py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl bg-[#00418d] shadow-xl md:grid-cols-2">
        <div className="flex flex-col justify-center bg-white p-6 sm:p-10">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#f7f9fc]">
            <Image
              src="/images/aboutpage/aboutus_whoweare.png"
              alt="Colleagues working together"
              fill
              sizes="(max-width: 768px) 90vw, 42vw"
              className="object-contain p-3"
            />
          </div>
          <h2 className="mt-6 text-2xl font-bold text-[#00418d]">
            SkillKwiz
          </h2>
          <p className="mt-2 leading-7 text-slate-600">
            Skill assessments for recruitment and workforce development.
          </p>
        </div>

        <div className="flex items-center p-6 sm:p-10">
          <AuthForm />
        </div>
      </div>
    </section>
  );
}
