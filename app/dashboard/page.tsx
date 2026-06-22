"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import EmptyState from "@/components/EmptyState";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useI18n } from "@/components/LanguageProvider";
import PageCard from "@/components/PageCard";
import TemplateGallery from "@/components/TemplateGallery";
import { supabase } from "@/lib/supabaseClient";

type UserInfo = {
  email: string;
  displayName: string;
};

type PageItem = {
  id: string;
  title: string;
  slug: string | null;
  created_at: string;
  updated_at?: string | null;
};

type ActiveTab = "overview" | "pages" | "templates" | "analytics" | "settings";

export default function Dashboard() {
  const router = useRouter();
  const { t } = useI18n();
  const [user, setUser] = useState<UserInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<ActiveTab>("overview");
  const [pages, setPages] = useState<PageItem[]>([]);

  const checkSession = useCallback(async () => {
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession();

    if (error || !session) {
      setLoading(false);
      router.replace("/login");
      return;
    }

    const displayName =
      session.user.user_metadata?.display_name ||
      session.user.user_metadata?.full_name ||
      session.user.user_metadata?.name ||
      session.user.email?.split("@")[0] ||
      "Utilisateur";

    setUser({
      email: session.user.email || "",
      displayName,
    });
    setLoading(false);
  }, [router]);

  const loadPages = useCallback(async () => {
    const { data, error } = await supabase
      .from("pages")
      .select("id,title,slug,created_at,updated_at")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setPages(data as PageItem[]);
    }
  }, []);

  useEffect(() => {
    // The dashboard is client-side auth gated; this effect synchronizes Supabase session state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    checkSession();
  }, [checkSession]);

  useEffect(() => {
    if (!user) return;
    // The page list is loaded after the authenticated user is known.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadPages();
  }, [loadPages, user]);

  const stats = useMemo(
    () => [
      { label: t("dashboard.pages"), value: pages.length.toString() },
      { label: t("dashboard.visits"), value: "0" },
      { label: t("dashboard.conversions"), value: "0%" },
      { label: t("dashboard.plan"), value: "Free" },
    ],
    [pages.length, t],
  );

  const tabs: Array<{ id: ActiveTab; label: string }> = [
    { id: "overview", label: t("dashboard.overview") },
    { id: "pages", label: t("dashboard.pages") },
    { id: "templates", label: t("common.templates") },
    { id: "analytics", label: t("common.analytics") },
    { id: "settings", label: t("common.settings") },
  ];

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/login");
  }

  function editPage(page: PageItem) {
    router.push(`/dashboard/${page.id}/edit`);
  }

  function viewPage(page: PageItem) {
    router.push(`/p/${page.slug || page.id}`);
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-emerald-500 border-t-transparent" />
          <p className="text-slate-400">{t("common.loading")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f8fb] text-slate-950 lg:flex">
      <aside className="border-b border-slate-200 bg-white lg:sticky lg:top-0 lg:h-screen lg:w-72 lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between p-6 lg:block">
          <h1 className="text-2xl font-black tracking-tight">
            Landing<span className="text-emerald-600">Craft</span>
          </h1>
          <button
            type="button"
            onClick={() => router.push("/dashboard/new")}
            className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-700 lg:mt-6 lg:w-full"
          >
            {t("dashboard.newPage")}
          </button>
        </div>

        <nav className="flex gap-2 overflow-x-auto px-6 pb-6 lg:block lg:space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap rounded-md px-4 py-2 text-left text-sm font-bold transition lg:w-full ${
                activeTab === tab.id
                  ? "bg-slate-950 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="hidden border-t border-slate-200 p-6 lg:block">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
            {t("dashboard.account")}
          </p>
          <p className="mt-2 truncate font-black">{user?.displayName}</p>
          <p className="truncate text-sm text-slate-500">{user?.email}</p>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-5 text-sm font-bold text-red-600 hover:text-red-700"
          >
            {t("common.logout")}
          </button>
        </div>
      </aside>

      <main className="flex-1 px-6 py-8 lg:px-10">
        <header className="flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">
              {t("dashboard.dashboard")}
            </p>
            <h2 className="mt-2 text-4xl font-black tracking-normal">
              {t("dashboard.hello")}, {user?.displayName}
            </h2>
            <p className="mt-3 max-w-2xl text-slate-600">
              {t("dashboard.subtitle")}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={() => router.push("/billing")}
              className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:border-slate-400"
            >
              {t("dashboard.upgrade")}
            </button>
          </div>
        </header>

        {activeTab === "overview" && (
          <section className="mt-8 space-y-8">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <p className="text-sm font-bold text-slate-500">
                    {stat.label}
                  </p>
                  <p className="mt-3 text-4xl font-black">{stat.value}</p>
                </div>
              ))}
            </div>

            <div>
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-2xl font-black">
                  {t("dashboard.recentPages")}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveTab("pages")}
                  className="text-sm font-bold text-emerald-700 hover:text-emerald-800"
                >
                  {t("dashboard.seeAll")}
                </button>
              </div>
              {pages.length === 0 ? (
                <EmptyState
                  title={t("dashboard.emptyTitle")}
                  description={t("dashboard.emptyDescription")}
                  actionLabel={t("dashboard.createPage")}
                  onAction={() => router.push("/dashboard/new")}
                />
              ) : (
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {pages.slice(0, 6).map((page) => (
                    <PageCard
                      key={page.id}
                      page={page}
                      onEdit={() => editPage(page)}
                      onView={() => viewPage(page)}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {activeTab === "pages" && (
          <section className="mt-8">
            <h3 className="mb-4 text-2xl font-black">
              {t("dashboard.yourPages")}
            </h3>
            {pages.length === 0 ? (
              <EmptyState
                title={t("dashboard.emptyTitle")}
                description={t("dashboard.emptyDescription")}
                actionLabel={t("dashboard.createPage")}
                onAction={() => router.push("/dashboard/new")}
              />
            ) : (
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {pages.map((page) => (
                  <PageCard
                    key={page.id}
                    page={page}
                    onEdit={() => editPage(page)}
                    onView={() => viewPage(page)}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === "templates" && (
          <section className="mt-8">
            <h3 className="mb-4 text-2xl font-black">
              {t("common.templates")}
            </h3>
            <TemplateGallery
              onSelectTemplate={(templateId) =>
                router.push(`/dashboard/new?template=${templateId}`)
              }
            />
          </section>
        )}

        {activeTab === "analytics" && (
          <section className="mt-8 rounded-lg border border-slate-200 bg-white p-8">
            <h3 className="text-2xl font-black">{t("common.analytics")}</h3>
            <p className="mt-3 text-slate-600">
              {t("dashboard.analyticsText")}
            </p>
          </section>
        )}

        {activeTab === "settings" && (
          <section className="mt-8 rounded-lg border border-slate-200 bg-white p-8">
            <h3 className="text-2xl font-black">{t("common.settings")}</h3>
            <p className="mt-3 text-slate-600">
              {t("dashboard.settingsText")}
            </p>
          </section>
        )}
      </main>
    </div>
  );
}
