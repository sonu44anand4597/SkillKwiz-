"use client";

import { useState, type FormEvent } from "react";
import { Pencil } from "lucide-react";

interface Profile {
  name: string;
  company: string;
  department: string;
  phone: string;
}

const inputClass = "w-full rounded-lg bg-white px-4 py-3 text-slate-900 placeholder:text-slate-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f6c648]";

export default function EmployerProfile() {
  const [profile, setProfile] = useState<Profile>({
    name: "Demo Employer",
    company: "Sample Employer",
    department: "Human Resources",
    phone: "",
  });
  const [draft, setDraft] = useState(profile);
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setProfile(draft);
    setIsEditing(false);
    setMessage("Demo profile updated in this browser only. It was not sent or stored.");
  };

  return (
    <section className="rounded-2xl bg-white/10 p-5 text-white sm:p-7" aria-labelledby="employer-profile-title">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full bg-[#f6c648] text-3xl font-bold text-[#163350]" aria-hidden="true">
          DE
        </div>

        {isEditing ? (
          <form onSubmit={save} className="w-full space-y-4">
            <label className="block">
              <span className="mb-1 block text-sm font-medium">Name</span>
              <input value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} name="name" type="text" autoComplete="name" required className={inputClass} />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-medium">Company</span>
              <input value={draft.company} onChange={(event) => setDraft({ ...draft, company: event.target.value })} name="company" type="text" autoComplete="organization" required className={inputClass} />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-medium">Department</span>
              <input value={draft.department} onChange={(event) => setDraft({ ...draft, department: event.target.value })} name="department" type="text" required className={inputClass} />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-medium">Contact number <span className="font-normal text-blue-100">(optional)</span></span>
              <input value={draft.phone} onChange={(event) => setDraft({ ...draft, phone: event.target.value })} name="phone" type="tel" autoComplete="tel" pattern="[+0-9() .-]{7,20}" className={inputClass} />
            </label>
            <div className="flex flex-wrap gap-3 pt-1">
              <button type="submit" className="min-h-11 rounded-lg bg-[#f6c648] px-5 font-semibold text-[#163350] hover:bg-[#ffda68] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Save in demo</button>
              <button type="button" onClick={() => { setDraft(profile); setIsEditing(false); }} className="min-h-11 rounded-lg border border-white/40 px-5 font-semibold hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Cancel</button>
            </div>
          </form>
        ) : (
          <div className="w-full min-w-0">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h1 id="employer-profile-title" className="text-3xl font-bold">{profile.name}</h1>
                <h2 className="mt-1 text-xl text-blue-100">{profile.company}</h2>
              </div>
              <button
                type="button"
                onClick={() => { setDraft(profile); setIsEditing(true); setMessage(""); }}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/40 px-4 font-medium hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Pencil className="h-4 w-4" aria-hidden="true" />
                Edit profile
              </button>
            </div>
            <dl className="mt-5 space-y-2">
              <div><dt className="inline font-medium">Department: </dt><dd className="inline">{profile.department}</dd></div>
              {profile.phone && <div><dt className="inline font-medium">Contact number: </dt><dd className="inline">{profile.phone}</dd></div>}
            </dl>
            {message && <p role="status" className="mt-4 text-sm text-blue-100">{message}</p>}
            <p className="mt-5 text-sm text-blue-100">Profile details are sample data and remain in this browser session.</p>
          </div>
        )}
      </div>
    </section>
  );
}
