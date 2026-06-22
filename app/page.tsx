"use client";

import Link from "next/link";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useI18n } from "@/components/LanguageProvider";

export default function Home() {
  const { t } = useI18n();

  const metrics = [
    { label: t("home.metricsPages"), value: "1.2k" },
    { label: t("home.metricsTemplates"), value: "24" },
    { label: t("home.metricsTime"), value: "8 min" },
  ];

  const features = [
    {
      title: t("home.featureEditorTitle"),
      description: t("home.featureEditorDescription"),
    },
    {
      title: t("home.featureTemplatesTitle"),
      description: t("home.featureTemplatesDescription"),
    },
    {
      title: t("home.featurePublishTitle"),
      description: t("home.featurePublishDescription"),
    },
  ];

  return (
    <main className="min-h-screen bg-[#f7f8fb] text-slate-950">
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-6 py-5">
        <Link href="/" className="text-xl font-black tracking-tight">
          Landing<span className="text-emerald-600">Craft</span>
        </Link>
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <Link
            href="/login"
            className="rounded-md px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-white"
          >
            {t("common.login")}
          </Link>
          <Link
            href="/register"
            className="rounded-md bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-800"
          >
            {t("common.start")}
          </Link>
        </div>
      </nav>

      <section className="mx-auto grid w-full max-w-7xl gap-10 px-6 pb-16 pt-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div>
          <p className="mb-4 inline-flex rounded-md border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
            {t("home.eyebrow")}
          </p>
          <h1 className="max-w-3xl text-5xl font-black leading-tight tracking-normal text-slate-950 md:text-6xl">
            {t("home.title")}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            {t("home.subtitle")}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/register"
              className="rounded-md bg-emerald-600 px-6 py-3 text-center font-bold text-white shadow-sm shadow-emerald-600/20 hover:bg-emerald-700"
            >
              {t("home.createWorkspace")}
            </Link>
            <Link
              href="/dashboard"
              className="rounded-md border border-slate-300 bg-white px-6 py-3 text-center font-bold text-slate-800 hover:border-slate-400"
            >
              {t("home.seeDashboard")}
            </Link>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-xl shadow-slate-200/70">
          <div className="rounded-md border border-slate-200 bg-slate-950 p-4 text-white">
            <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-sm text-slate-400">
                  {t("home.previewWorkspace")}
                </p>
                <p className="font-bold">Acme Growth</p>
              </div>
              <span className="rounded-md bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
                {t("home.previewLive")}
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {metrics.map((metric) => (
                <div key={metric.label} className="rounded-md bg-white/8 p-4">
                  <p className="text-2xl font-black">{metric.value}</p>
                  <p className="mt-1 text-xs text-slate-400">{metric.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-md bg-white p-5 text-slate-950">
              <p className="text-sm font-bold text-emerald-700">
                {t("home.previewTemplate")}
              </p>
              <h2 className="mt-3 text-2xl font-black">
                {t("home.previewTitle")}
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {t("home.previewDescription")}
              </p>
              <div className="mt-5 h-2 w-full rounded-full bg-slate-100">
                <div className="h-2 w-3/4 rounded-full bg-emerald-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid w-full max-w-7xl gap-5 px-6 py-14 md:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-lg border border-slate-200 p-6"
            >
              <h2 className="text-lg font-black">{feature.title}</h2>
              <p className="mt-3 leading-7 text-slate-600">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
