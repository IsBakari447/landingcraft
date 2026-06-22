"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useI18n } from "@/components/LanguageProvider";
import { supabase } from "@/lib/supabaseClient";

export default function RegisterPage() {
  const router = useRouter();
  const { t } = useI18n();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (password.length < 6) {
      setError(t("auth.passwordTooShort"));
      return;
    }

    if (password !== confirm) {
      setError(t("auth.passwordMismatch"));
      return;
    }

    setLoading(true);
    const normalizedEmail = email.trim().toLowerCase();
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: normalizedEmail,
      password,
      options: {
        data: { name: name.trim() },
        emailRedirectTo:
          typeof window !== "undefined"
            ? `${window.location.origin}/dashboard`
            : undefined,
      },
    });
    setLoading(false);

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    if (!data.session) {
      setSuccess(
        t("auth.confirmEmail"),
      );
      setPassword("");
      setConfirm("");
      return;
    }

    router.replace("/dashboard");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f8fb] px-6 py-10">
      <form
        onSubmit={handleRegister}
        className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/70"
      >
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="text-2xl font-black tracking-tight">
            Landing<span className="text-emerald-600">Craft</span>
          </Link>
          <LanguageSwitcher />
        </div>
        <h1 className="mt-8 text-3xl font-black text-slate-950">
          {t("auth.registerTitle")}
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          {t("auth.registerSubtitle")}
        </p>

        {error ? (
          <div className="mt-5 rounded-md border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-700">
            {error}
          </div>
        ) : null}

        {success ? (
          <div className="mt-5 rounded-md border border-emerald-200 bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">
            {success}
          </div>
        ) : null}

        <label className="mt-6 block text-sm font-bold text-slate-700">
          {t("common.fullName")}
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-3 text-slate-950"
            autoComplete="name"
            required
          />
        </label>

        <label className="mt-4 block text-sm font-bold text-slate-700">
          {t("common.email")}
          <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
            className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-3 text-slate-950"
            autoComplete="email"
            required
          />
        </label>

        <label className="mt-4 block text-sm font-bold text-slate-700">
          {t("common.password")}
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-3 text-slate-950"
            autoComplete="new-password"
            required
          />
        </label>

        <label className="mt-4 block text-sm font-bold text-slate-700">
          {t("common.confirmPassword")}
          <input
            type="password"
            value={confirm}
            onChange={(event) => setConfirm(event.target.value)}
            className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-3 text-slate-950"
            autoComplete="new-password"
            required
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-md bg-emerald-600 px-4 py-3 font-bold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? t("auth.registerLoading") : t("auth.registerButton")}
        </button>

        <p className="mt-5 text-center text-sm text-slate-500">
          {t("auth.hasAccount")}{" "}
          <Link href="/login" className="font-bold text-emerald-700">
            {t("auth.loginButton")}
          </Link>
        </p>
      </form>
    </main>
  );
}
