"use client";

import AuthForm from "@/components/auth-form";

interface LoginFormProps {
  onLogin: (userType: "employer" | "employee") => void;
}

export default function LoginForm({ onLogin }: LoginFormProps) {
  return (
    <AuthForm
      title="Access the SkillKwiz demo"
      selectRole
      onSignIn={onLogin}
    />
  );
}
