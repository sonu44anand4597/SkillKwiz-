"use client";

import { useState, type FormEvent } from "react";

interface EmployerRegistrationProps {
  onSubmit: () => void;
}

const inputClass = "w-full rounded-lg bg-white px-4 py-3 text-slate-900 placeholder:text-slate-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f6c648]";

export default function EmployerRegistration({ onSubmit }: EmployerRegistrationProps) {
  const [authorized, setAuthorized] = useState<"yes" | "no" | "">("");
  const [notice, setNotice] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <div className="text-white">
      <h1 className="text-center text-3xl font-semibold">Employer Registration</h1>
      <p className="mx-auto mt-2 max-w-xl text-center text-sm leading-6 text-blue-100">
        Demo form only. Information is checked in your browser and is not sent or stored.
      </p>

      <form className="mt-8 space-y-5" onSubmit={submit}>
        <fieldset>
          <legend className="mb-2 font-medium">Name</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <label><span className="sr-only">First name</span><input name="first-name" type="text" autoComplete="given-name" placeholder="First Name" required className={inputClass} /></label>
            <label><span className="sr-only">Last name</span><input name="last-name" type="text" autoComplete="family-name" placeholder="Last Name" required className={inputClass} /></label>
          </div>
        </fieldset>

        <label className="block">
          <span className="mb-2 block font-medium">Company</span>
          <input name="company" type="text" autoComplete="organization" placeholder="Company name" required className={inputClass} />
        </label>

        <label className="block">
          <span className="mb-2 block font-medium">Email</span>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input name="email" type="email" autoComplete="email" placeholder="Enter email" required className={`min-w-0 flex-1 ${inputClass}`} />
            <button type="button" onClick={() => setNotice("Email verification isn't connected in this demo.")} className="min-h-12 rounded-lg border border-white/40 px-4 font-medium transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Request demo OTP</button>
          </div>
        </label>

        <label className="block">
          <span className="mb-2 block font-medium">Phone</span>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input name="phone" type="tel" autoComplete="tel" placeholder="Enter phone number" pattern="[+0-9() .-]{7,20}" required className={`min-w-0 flex-1 ${inputClass}`} />
            <button type="button" onClick={() => setNotice("Phone verification isn't connected in this demo.")} className="min-h-12 rounded-lg border border-white/40 px-4 font-medium transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Request demo OTP</button>
          </div>
        </label>

        <fieldset>
          <legend className="mb-2 font-medium">Are you authorized to pay?</legend>
          <div className="flex flex-wrap gap-5">
            {(["yes", "no"] as const).map((value) => (
              <label key={value} className="flex min-h-11 items-center gap-2 rounded-lg border border-white/25 px-4">
                <input type="radio" name="authorized" value={value} required checked={authorized === value} onChange={() => setAuthorized(value)} className="h-4 w-4 accent-[#f6c648]" />
                <span className="capitalize">{value}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {authorized === "yes" && (
          <label className="block">
            <span className="mb-2 block font-medium">Authorization details</span>
            <input name="authorization-details" type="text" required placeholder="Authorization details" className={inputClass} />
          </label>
        )}

        <label className="block">
          <span className="mb-2 block font-medium">Department</span>
          <select name="department" defaultValue="Human Resources" className={inputClass}>
            <option>Human Resources</option>
            <option>Engineering</option>
            <option>Marketing</option>
            <option>Sales</option>
            <option>Finance</option>
          </select>
        </label>

        {notice && <p role="status" className="rounded-lg bg-white/10 p-3 text-sm text-blue-50">{notice}</p>}

        <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
          <button type="submit" className="min-h-12 rounded-lg bg-[#f6c648] px-8 font-semibold text-[#163350] transition-colors hover:bg-[#ffda68] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Submit</button>
          <button type="reset" onClick={() => { setAuthorized(""); setNotice(""); }} className="min-h-12 rounded-lg border border-white/40 px-8 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Reset</button>
        </div>
      </form>
    </div>
  );
}
