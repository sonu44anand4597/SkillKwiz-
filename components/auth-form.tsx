"use client";

import { useState, type FormEvent } from "react";
import { Eye, EyeOff, Lock, Mail, UserRound } from "lucide-react";

type UserType = "employer" | "employee";

interface AuthFormProps {
  onSignIn?: (userType: UserType) => void;
  selectRole?: boolean;
  title?: string;
}

export default function AuthForm({
  onSignIn,
  selectRole = false,
  title = "Sign in to SkillKwiz",
}: AuthFormProps) {
  const [mode, setMode] = useState<"sign-in" | "sign-up">("sign-in");
  const [userType, setUserType] = useState<UserType>("employee");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [formKey, setFormKey] = useState(0);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const password = String(formData.get("password") ?? "");
    const confirmation = String(formData.get("confirm-password") ?? "");

    if (mode === "sign-up" && !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password)) {
      setError("Use at least 8 characters, including an uppercase letter, a lowercase letter, and a number.");
      return;
    }
    if (mode === "sign-up" && password !== confirmation) {
      setError("The passwords do not match.");
      return;
    }

    setIsLoading(true);
    await new Promise((resolve) => window.setTimeout(resolve, 450));
    setIsLoading(false);

    if (mode === "sign-in" && onSignIn) {
      onSignIn(userType);
      return;
    }

    setMessage(
      mode === "sign-up"
        ? "Your details pass this front-end demo validation. No account was created, and nothing was sent or saved."
        : "This is a front-end demonstration. Authentication is not connected, so no account was signed in.",
    );
  };

  const switchMode = (nextMode: "sign-in" | "sign-up") => {
    setMode(nextMode);
    setError("");
    setMessage("");
    setFormKey((key) => key + 1);
  };

  const fieldClass = "w-full rounded-lg border border-white/15 bg-white px-4 py-3 pl-11 text-slate-900 placeholder:text-slate-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6c648]";

  return (
    <div className="w-full text-white">
      <h2 className="text-center text-2xl font-bold">
        {mode === "sign-in" ? title : "Create your SkillKwiz account"}
      </h2>
      <p className="mt-2 text-center text-sm text-blue-100">
        Front-end demo only. Authentication details are not sent or stored.
      </p>

      <div className="mt-6 grid grid-cols-2 rounded-xl bg-black/15 p-1" role="group" aria-label="Account access">
        <button
          type="button"
          aria-pressed={mode === "sign-in"}
          onClick={() => switchMode("sign-in")}
          className={`min-h-11 rounded-lg px-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${mode === "sign-in" ? "bg-white text-[#00418d]" : "text-white hover:bg-white/10"}`}
        >
          Sign In
        </button>
        <button
          type="button"
          aria-pressed={mode === "sign-up"}
          onClick={() => switchMode("sign-up")}
          className={`min-h-11 rounded-lg px-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${mode === "sign-up" ? "bg-white text-[#00418d]" : "text-white hover:bg-white/10"}`}
        >
          Sign Up
        </button>
      </div>

      {selectRole && (
        <div className="mt-5 grid grid-cols-2 gap-3" aria-label="Account type">
          {(["employee", "employer"] as const).map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => setUserType(role)}
              aria-pressed={userType === role}
              className={`min-h-11 rounded-lg border px-3 text-sm font-semibold capitalize transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${userType === role ? "border-[#f6c648] bg-[#f6c648] text-[#173452]" : "border-white/30 text-white hover:bg-white/10"}`}
            >
              {role}
            </button>
          ))}
        </div>
      )}

      <form key={formKey} className="mt-5 space-y-4" onSubmit={submit}>
        {mode === "sign-up" && (
          <label className="relative block">
            <span className="sr-only">Full name</span>
            <UserRound className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" aria-hidden="true" />
            <input
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Full name"
              className={fieldClass}
            />
          </label>
        )}
        <label className="relative block">
          <span className="sr-only">Email address</span>
          <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" aria-hidden="true" />
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="Email address"
            className={fieldClass}
          />
        </label>
        <label className="relative block">
          <span className="sr-only">Password</span>
          <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" aria-hidden="true" />
          <input
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete={mode === "sign-up" ? "new-password" : "current-password"}
            minLength={8}
            required
            placeholder="Password"
            className={`${fieldClass} pr-12`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((shown) => !shown)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00418d]"
          >
            {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        </label>
        {mode === "sign-up" && (
          <label className="relative block">
            <span className="sr-only">Confirm password</span>
            <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" aria-hidden="true" />
            <input
              name="confirm-password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              minLength={8}
              required
              placeholder="Confirm password"
              className={fieldClass}
            />
          </label>
        )}

        {error && <p role="alert" className="text-sm font-medium text-rose-100">{error}</p>}
        {message && <p role="status" className="rounded-lg bg-white/10 p-3 text-sm leading-6 text-white">{message}</p>}

        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-[#f73e5d] px-5 font-semibold text-white transition-colors hover:bg-[#df2e4d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-wait disabled:opacity-70"
        >
          {isLoading ? "Please wait…" : mode === "sign-in" ? "Sign In" : "Create demo account"}
        </button>
      </form>
    </div>
  );
}
