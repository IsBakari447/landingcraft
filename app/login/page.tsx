"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useI18n } from "@/components/LanguageProvider";
import { supabase } from "@/lib/supabaseClient";

export default function LoginPage() {
  const router = useRouter();
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  function getFriendlyAuthError(message: string) {
    if (message.toLowerCase().includes("invalid login credentials")) {
      return t("auth.invalidCredentials");
    }

    if (message.toLowerCase().includes("email not confirmed")) {
      return t("auth.emailNotConfirmed");
    }

    return message;
  }

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setNotice("");

    const normalizedEmail = email.trim().toLowerCase();

    const { error } = await supabase.auth.signInWithPassword({
      email: normalizedEmail,
      password,
    });

    setLoading(false);

    if (error) {
      setErrorMsg(getFriendlyAuthError(error.message));
      return;
    }

    router.replace("/dashboard");
  }

  async function resendConfirmation() {
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setErrorMsg(t("auth.resendNeedEmail"));
      return;
    }

    setResending(true);
    setErrorMsg("");
    setNotice("");

    const { error } = await supabase.auth.resend({
      type: "signup",
      email: normalizedEmail,
      options: {
        emailRedirectTo:
          typeof window !== "undefined"
            ? `${window.location.origin}/dashboard`
            : undefined,
      },
    });

    setResending(false);

    if (error) {
      setErrorMsg(getFriendlyAuthError(error.message));
      return;
    }

    setNotice(t("auth.resendSuccess"));
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f8fb] px-6 py-10">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/70"
      >
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="text-2xl font-black tracking-tight">
            Landing<span className="text-emerald-600">Craft</span>
          </Link>
          <LanguageSwitcher />
        </div>
        <h1 className="mt-8 text-3xl font-black text-slate-950">
          {t("auth.loginTitle")}
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          {t("auth.loginSubtitle")}
        </p>

        {errorMsg ? (
          <div className="mt-5 rounded-md border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-700">
            {errorMsg}
          </div>
        ) : null}

        {notice ? (
          <div className="mt-5 rounded-md border border-emerald-200 bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">
            {notice}
          </div>
        ) : null}

        <label className="mt-6 block text-sm font-bold text-slate-700">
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
            autoComplete="current-password"
            required
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-md bg-slate-950 px-4 py-3 font-bold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? t("auth.loginLoading") : t("auth.loginButton")}
        </button>

        <button
          type="button"
          onClick={resendConfirmation}
          disabled={resending}
          className="mt-3 w-full rounded-md border border-slate-300 bg-white px-4 py-3 font-bold text-slate-700 hover:border-slate-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {resending ? t("auth.resendLoading") : t("auth.resendConfirmation")}
        </button>

        <p className="mt-5 text-center text-sm text-slate-500">
          {t("auth.noAccount")}{" "}
          <Link href="/register" className="font-bold text-emerald-700">
            {t("common.register")}
          </Link>
        </p>
      </form>
    </main>
  );
}
