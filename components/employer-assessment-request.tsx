"use client";

import { useState, type FormEvent } from "react";
import SuccessMessage from "@/components/success-message";

const skills = ["C++", "Python", "Java", "SQL", "React"];
const inputClass = "w-full rounded-lg bg-white px-4 py-3 text-slate-900 placeholder:text-slate-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f6c648]";

export default function EmployerAssessmentRequest() {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const toggleSkill = (skill: string) => {
    setSelectedSkills((current) =>
      current.includes(skill)
        ? current.filter((item) => item !== skill)
        : [...current, skill],
    );
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (selectedSkills.length === 0) {
      setError("Select at least one skill for the assessment request.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <div className="text-white">
      <h1 className="text-center text-3xl font-semibold">Employer Skill Assessment Request</h1>
      <p className="mx-auto mt-2 max-w-2xl text-center text-sm leading-6 text-blue-100">
        Front-end demonstration form. Candidate information is not sent or stored, and no payment details are collected.
      </p>

      <form className="mt-8 space-y-5" onSubmit={submit}>
        <fieldset>
          <legend className="mb-2 font-medium">Candidate name</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <label><span className="sr-only">First name</span><input name="first-name" type="text" autoComplete="given-name" placeholder="First Name" required className={inputClass} /></label>
            <label><span className="sr-only">Last name</span><input name="last-name" type="text" autoComplete="family-name" placeholder="Last Name" required className={inputClass} /></label>
          </div>
        </fieldset>

        <label className="block">
          <span className="mb-2 block font-medium">Candidate email</span>
          <input name="email" type="email" autoComplete="email" placeholder="Enter email" required className={inputClass} />
        </label>

        <label className="block">
          <span className="mb-2 block font-medium">Candidate phone</span>
          <input name="phone" type="tel" autoComplete="tel" placeholder="Enter phone number" pattern="[+0-9() .-]{7,20}" required className={inputClass} />
        </label>

        <label className="block">
          <span className="mb-2 block font-medium">Job family</span>
          <select name="job-family" defaultValue="" required className={inputClass}>
            <option value="" disabled>Select a job family</option>
            <option>IT</option>
            <option>Accounting</option>
            <option>Finance</option>
            <option>Law</option>
            <option>Pharmacy</option>
            <option>Architecture</option>
          </select>
        </label>

        <fieldset>
          <legend className="mb-2 font-medium">Skills to assess</legend>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => (
              <label key={skill} className="flex min-h-11 items-center gap-3 rounded-lg border border-white/25 px-4">
                <input type="checkbox" checked={selectedSkills.includes(skill)} onChange={() => toggleSkill(skill)} className="h-4 w-4 accent-[#f6c648]" />
                <span>{skill}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className="block">
          <span className="mb-2 block font-medium">ID document type <span className="font-normal text-blue-100">(optional)</span></span>
          <select name="id-type" defaultValue="" className={inputClass}>
            <option value="">Select an ID type</option>
            <option>PAN Card</option>
            <option>Aadhaar Card</option>
            <option>Voter ID</option>
            <option>Passport</option>
          </select>
        </label>

        {error && <p role="alert" className="text-sm font-medium text-rose-100">{error}</p>}

        <div className="flex justify-center pt-2">
          <button type="submit" className="min-h-12 rounded-lg bg-[#f6c648] px-8 font-semibold text-[#163350] transition-colors hover:bg-[#ffda68] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            Submit demo request
          </button>
        </div>
      </form>

      {submitted && (
        <SuccessMessage
          title="Thank you!"
          message="Your assessment request passed the demo validation. No candidate information or payment was sent or saved."
          buttonText="Close"
          onContinue={() => setSubmitted(false)}
          onClose={() => setSubmitted(false)}
        />
      )}
    </div>
  );
}
