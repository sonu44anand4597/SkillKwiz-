"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Calendar, Clock, Info } from "lucide-react";
import SuccessMessage from "@/components/success-message";

const fieldClass = "w-full rounded-lg bg-white px-4 py-3 text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f6c648]";

function localDateValue() {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 10);
}

export default function ScheduleAssessment() {
  const [submitted, setSubmitted] = useState(false);
  const [minimumDate, setMinimumDate] = useState("");

  useEffect(() => setMinimumDate(localDateValue()), []);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="text-white">
      <h1 className="text-center text-3xl font-semibold">Schedule Assessment</h1>
      <p className="mx-auto mt-2 max-w-xl text-center text-blue-100">
        Request an assessment slot using this front-end demonstration form.
      </p>

      <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#2d5184]/80 p-4 text-sm leading-6 text-blue-50">
        <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <p>Assessment requests are not sent or stored in this demo.</p>
      </div>

      <form className="mt-6 space-y-5" onSubmit={submit}>
        <label className="block">
          <span className="mb-2 block font-medium">Country</span>
          <select name="country" defaultValue="India" required className={fieldClass}>
            <option>India</option>
            <option>United States</option>
            <option>United Kingdom</option>
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block font-medium">Postal code</span>
          <input name="postal-code" type="text" autoComplete="postal-code" placeholder="Enter your postal code" required className={fieldClass} />
        </label>

        <label className="block">
          <span className="mb-2 block font-medium">Testing centre</span>
          <input name="testing-centre" type="text" placeholder="Enter your preferred centre" required className={fieldClass} />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block font-medium">Date</span>
            <span className="flex items-center gap-2 rounded-lg bg-white px-3 text-slate-600">
              <Calendar className="h-5 w-5 shrink-0" aria-hidden="true" />
              <input name="date" type="date" min={minimumDate || undefined} required className="min-w-0 flex-1 bg-transparent py-3 text-slate-900 focus-visible:outline-none" />
            </span>
          </label>
          <label className="block">
            <span className="mb-2 block font-medium">Time</span>
            <span className="flex items-center gap-2 rounded-lg bg-white px-3 text-slate-600">
              <Clock className="h-5 w-5 shrink-0" aria-hidden="true" />
              <input name="time" type="time" required className="min-w-0 flex-1 bg-transparent py-3 text-slate-900 focus-visible:outline-none" />
            </span>
          </label>
        </div>

        <div className="flex justify-center pt-2">
          <button type="submit" className="min-h-12 rounded-lg bg-[#f6c648] px-10 font-semibold text-[#163350] transition-colors hover:bg-[#ffda68] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            Request assessment slot
          </button>
        </div>
      </form>

      {submitted && (
        <SuccessMessage
          title="Thank you!"
          message="Your assessment request passed the demo validation. No request was sent or saved."
          buttonText="Close"
          onContinue={() => setSubmitted(false)}
          onClose={() => setSubmitted(false)}
        />
      )}
    </div>
  );
}
