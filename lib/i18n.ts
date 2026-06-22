export const locales = ["fr", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "fr";

export const localeLabels: Record<Locale, string> = {
  fr: "FR",
  en: "EN",
};

export const dictionaries = {
  fr: {
    common: {
      brand: "LandingCraft",
      login: "Connexion",
      logout: "Deconnexion",
      register: "Creer un compte",
      start: "Commencer",
      backDashboard: "Retour dashboard",
      loading: "Chargement...",
      email: "Email",
      password: "Mot de passe",
      confirmPassword: "Confirmer le mot de passe",
      fullName: "Nom complet",
      view: "Voir",
      edit: "Modifier",
      save: "Enregistrer",
      templates: "Templates",
      settings: "Parametres",
      analytics: "Analytics",
    },
    home: {
      eyebrow: "Plateforme SaaS de landing pages",
      title: "Creez des landing pages propres, rapides et pretes a vendre.",
      subtitle:
        "LandingCraft aide les independants et petites equipes a construire, publier et piloter leurs pages sans empiler des outils compliques.",
      createWorkspace: "Creer mon espace",
      seeDashboard: "Voir le dashboard",
      metricsPages: "Pages publiees",
      metricsTemplates: "Templates prets",
      metricsTime: "Temps de lancement",
      featureEditorTitle: "Editeur visuel",
      featureEditorDescription:
        "Assemblez titres, sections, images et appels a l'action sans quitter votre navigateur.",
      featureTemplatesTitle: "Templates orientes conversion",
      featureTemplatesDescription:
        "Demarrez avec des structures propres pour SaaS, service, portfolio ou lancement produit.",
      featurePublishTitle: "Publication instantanee",
      featurePublishDescription:
        "Chaque landing page dispose d'une URL partageable et d'un rendu responsive.",
      previewWorkspace: "Workspace",
      previewLive: "Live",
      previewTemplate: "Template SaaS B2B",
      previewTitle: "Une page claire pour convertir vos visiteurs",
      previewDescription:
        "Hero, benefices, preuve sociale, prix et CTA final sont deja structures pour lancer plus vite.",
    },
    auth: {
      loginTitle: "Connexion",
      loginSubtitle: "Accedez a votre espace pour gerer vos landing pages.",
      loginButton: "Se connecter",
      loginLoading: "Connexion...",
      noAccount: "Pas encore de compte ?",
      hasAccount: "Deja inscrit ?",
      resendConfirmation: "Renvoyer l'email de confirmation",
      resendLoading: "Envoi...",
      resendNeedEmail: "Saisissez votre email avant de renvoyer la confirmation.",
      resendSuccess: "Email de confirmation renvoye. Verifiez votre boite mail.",
      invalidCredentials:
        "Email ou mot de passe incorrect. Si vous venez de creer le compte, verifiez aussi l'email de confirmation.",
      emailNotConfirmed:
        "Votre email n'est pas encore confirme. Verifiez votre boite mail avant de vous connecter.",
      registerTitle: "Creer un compte",
      registerSubtitle:
        "Lancez votre premier workspace LandingCraft en quelques secondes.",
      registerButton: "Creer mon compte",
      registerLoading: "Creation...",
      passwordTooShort: "Le mot de passe doit contenir au moins 6 caracteres.",
      passwordMismatch: "Les mots de passe ne correspondent pas.",
      confirmEmail:
        "Compte cree. Verifiez votre boite mail puis confirmez votre adresse avant de vous connecter.",
    },
    dashboard: {
      overview: "Vue d'ensemble",
      pages: "Pages",
      newPage: "Nouvelle page",
      account: "Compte",
      dashboard: "Dashboard",
      hello: "Bonjour",
      subtitle:
        "Retrouvez vos pages, templates et indicateurs dans un espace clair pense pour publier vite.",
      upgrade: "Passer au Pro",
      visits: "Visites",
      conversions: "Conversions",
      plan: "Plan",
      recentPages: "Pages recentes",
      seeAll: "Voir tout",
      emptyTitle: "Aucune page pour le moment",
      emptyDescription:
        "Creez votre premiere page pour obtenir un lien public partageable.",
      createPage: "Creer une page",
      yourPages: "Vos pages",
      analyticsText:
        "Les statistiques detaillees seront branchees ici quand le suivi des visites sera disponible.",
      settingsText:
        "Gererez bientot ici le workspace, le domaine et les preferences de publication.",
    },
  },
  en: {
    common: {
      brand: "LandingCraft",
      login: "Log in",
      logout: "Log out",
      register: "Create account",
      start: "Start",
      backDashboard: "Back to dashboard",
      loading: "Loading...",
      email: "Email",
      password: "Password",
      confirmPassword: "Confirm password",
      fullName: "Full name",
      view: "View",
      edit: "Edit",
      save: "Save",
      templates: "Templates",
      settings: "Settings",
      analytics: "Analytics",
    },
    home: {
      eyebrow: "SaaS landing page platform",
      title: "Create clean, fast landing pages ready to sell.",
      subtitle:
        "LandingCraft helps freelancers and small teams build, publish, and manage pages without stacking complicated tools.",
      createWorkspace: "Create my workspace",
      seeDashboard: "View dashboard",
      metricsPages: "Published pages",
      metricsTemplates: "Ready templates",
      metricsTime: "Launch time",
      featureEditorTitle: "Visual editor",
      featureEditorDescription:
        "Assemble headlines, sections, images, and calls to action without leaving your browser.",
      featureTemplatesTitle: "Conversion-focused templates",
      featureTemplatesDescription:
        "Start from clean structures for SaaS, services, portfolios, or product launches.",
      featurePublishTitle: "Instant publishing",
      featurePublishDescription:
        "Every landing page gets a shareable URL and responsive rendering.",
      previewWorkspace: "Workspace",
      previewLive: "Live",
      previewTemplate: "B2B SaaS template",
      previewTitle: "A clear page built to convert visitors",
      previewDescription:
        "Hero, benefits, social proof, pricing, and final CTA are already structured so you can launch faster.",
    },
    auth: {
      loginTitle: "Log in",
      loginSubtitle: "Access your workspace to manage your landing pages.",
      loginButton: "Log in",
      loginLoading: "Logging in...",
      noAccount: "No account yet?",
      hasAccount: "Already registered?",
      resendConfirmation: "Resend confirmation email",
      resendLoading: "Sending...",
      resendNeedEmail: "Enter your email before resending confirmation.",
      resendSuccess: "Confirmation email sent. Check your inbox.",
      invalidCredentials:
        "Email or password is incorrect. If you just created the account, also check the confirmation email.",
      emailNotConfirmed:
        "Your email is not confirmed yet. Check your inbox before logging in.",
      registerTitle: "Create account",
      registerSubtitle:
        "Launch your first LandingCraft workspace in a few seconds.",
      registerButton: "Create my account",
      registerLoading: "Creating...",
      passwordTooShort: "Password must contain at least 6 characters.",
      passwordMismatch: "Passwords do not match.",
      confirmEmail:
        "Account created. Check your inbox and confirm your email before logging in.",
    },
    dashboard: {
      overview: "Overview",
      pages: "Pages",
      newPage: "New page",
      account: "Account",
      dashboard: "Dashboard",
      hello: "Hello",
      subtitle:
        "Find your pages, templates, and metrics in a clear workspace designed for fast publishing.",
      upgrade: "Upgrade to Pro",
      visits: "Visits",
      conversions: "Conversions",
      plan: "Plan",
      recentPages: "Recent pages",
      seeAll: "View all",
      emptyTitle: "No pages yet",
      emptyDescription: "Create your first page to get a public shareable link.",
      createPage: "Create page",
      yourPages: "Your pages",
      analyticsText:
        "Detailed analytics will appear here when visit tracking is available.",
      settingsText:
        "Workspace, domain, and publishing preferences will be managed here soon.",
    },
  },
} as const;

type Dictionary = typeof dictionaries.fr;
type DotPrefix<T extends string, U extends string> = `${T}.${U}`;

export type TranslationKey = {
  [K in keyof Dictionary & string]: {
    [P in keyof Dictionary[K] & string]: DotPrefix<K, P>;
  }[keyof Dictionary[K] & string];
}[keyof Dictionary & string];

export function hasLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function translate(locale: Locale, key: TranslationKey) {
  const [section, item] = key.split(".") as [
    keyof Dictionary,
    keyof Dictionary[keyof Dictionary],
  ];

  const sectionDictionary = dictionaries[locale][section] as Record<
    string,
    string
  >;

  return sectionDictionary[item as string] || key;
}
