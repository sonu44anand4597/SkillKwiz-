"use client";

import { useEffect, useRef } from "react";
import { CheckCircle, X } from "lucide-react";

interface SuccessMessageProps {
  title: string;
  message: string;
  buttonText: string;
  onContinue: () => void;
  onClose: () => void;
}

export default function SuccessMessage({
  title,
  message,
  buttonText,
  onContinue,
  onClose,
}: SuccessMessageProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/65 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="success-title"
        className="relative w-full max-w-md rounded-2xl bg-white p-7 text-center text-slate-800 shadow-2xl sm:p-9"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close confirmation"
          className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00418d]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-700">
          <CheckCircle className="h-10 w-10" aria-hidden="true" />
        </div>
        <h2 id="success-title" className="mt-5 text-2xl font-bold text-[#00418d]">
          {title}
        </h2>
        <p className="mt-3 leading-7 text-slate-600">{message}</p>
        <p className="mt-3 text-xs leading-5 text-slate-500">
          This is a front-end demonstration. The information was not sent or stored.
        </p>
        <button
          type="button"
          onClick={onContinue}
          className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-[#00418d] px-5 font-semibold text-white transition-colors hover:bg-[#00336f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00418d]"
        >
          {buttonText}
        </button>
      </section>
    </div>
  );
}
