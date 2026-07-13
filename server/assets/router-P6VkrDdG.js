import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { Link, createRootRouteWithContext, useRouter, Outlet, HeadContent, Scripts, createFileRoute, lazyRouteComponent, createRouter } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { useState, useEffect, createContext, useContext } from "react";
import { X, Menu } from "lucide-react";
const appCss = "/greek-dev-spark-66a0cffd/assets/styles-CZQoVGYU.css";
const translations = {
  /* Αγγλικά */
  en: {
    // Nav
    "nav.home": "Home",
    "nav.projects": "Projects",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.language": "Language",
    // Footer
    "footer.copy": "Collaboration 2greekdevs.gr",
    // Home
    "home.available": "Available for new projects",
    "home.hero.line1": "Website Developer",
    "home.hero.line2a": "building",
    "home.hero.clean": "clean",
    "home.hero.line2b": "sites",
    "home.cta.work": "See my work",
    "home.cta.contact": "Get in touch",
    "home.toolkit": "Toolkit",
    "home.toolkit.title": "I create websites in the following languages.",
    "home.years": "Years writing code",
    "home.shipped": "Shipped projects",
    "home.feedback.label": "Client feedback",
    "home.feedback.quote": "Eydokimos delivered beyond expectations — clean code, sharp eye, and a calm process from start to ship.",
    "home.selected": "Team work",
    "home.recent": "Recent projects",
    "home.viewall": "View all",
    // About
    "about.eyebrow": "About",
    "about.title": "Hey, I'm Eydokimos.",
    "about.p1.a": "I'm a ",
    "about.p1.role": "Website Developer",
    "about.p1.b": " who cares about clean layouts, sharp UI, and sites that feel considered.",
    "about.p2.a": "I work with React and modern JavaScript to build responsive and accessible websites.",
    "about.skills.web": "Web",
    "about.skills.game": "Game Dev",
    "about.skills.tools": "Tools",
    // Projects
    "projects.eyebrow": "Portfolio",
    "projects.title": "Projects",
    "projects.intro": "Completed projects",
    // Contact
    "contact.eyebrow": "Contact",
    "contact.title.a": "Let's build",
    "contact.title.b": "something ",
    "contact.title.good": "good.",
    "contact.intro": "Have a project in mind, an idea you want to test, or just want to say hi? Pick a channel — I usually reply within a day.",
    "contact.form.title": "Send a message",
    "contact.form.subtitle": "Fill in the form below — your message goes straight to my inbox.",
    "contact.name": "Name",
    "contact.name.ph": "Your name",
    "contact.email": "Email",
    "contact.email.ph": "you@gmail.com",
    "contact.message": "Message",
    "contact.message.ph": "Tell me about your project...",
    "contact.send": "Send message",
    // Feedback
    "fb.eyebrow": "Visitor feedback",
    "fb.title": "Leave a comment & rating",
    "fb.name": "Your name",
    "fb.name.ph": "Jane Doe e.g.",
    "fb.rating": "Rating",
    "fb.comment": "Comment",
    "fb.comment.ph": "Leave me your comment...",
    "fb.submit": "Submit feedback",
    "fb.loading": "Loading feedback…",
    "fb.empty": "No feedback yet — be the first to leave one.",
    "fb.avg.review": "review",
    "fb.avg.reviews": "reviews",
    "fb.avg.suffix": "avg",
    "fb.toast.invalid": "Invalid input",
    "fb.toast.error": "Could not submit feedback. Try again.",
    "fb.toast.success": "Thanks for the feedback!",
    "fb.err.name.required": "Name is required",
    "fb.err.name.long": "Name is too long",
    "fb.err.rating": "Please choose a rating",
    "fb.err.comment.required": "Comment cannot be empty",
    "fb.err.comment.long": "Comment must be under 1000 characters",
    // Projects data
    "proj.2greekdevs-platform.title": "More info",
    "proj.2greekdevs-platform.desc": "An information platform for a team of developers.",
    "proj.portfolio-site.title": "Personal Portfolio",
    "proj.portfolio-site.desc": "This website is information for a group of developers",
    "proj.embedded-firmware.title": "Embedded Sensor Firmware",
    "proj.embedded-firmware.desc": "Low-level C firmware for an IoT sensor array — efficient memory management and real-time data acquisition.",
    "proj.react-component-lib.title": "React Component Library",
    "proj.react-component-lib.desc": "Internal design-system library with 40+ accessible components, full TypeScript support, and Storybook docs."
  },
  /* Ελληνικά */
  el: {
    "nav.home": "Αρχική",
    "nav.projects": "Έργα",
    "nav.about": "Σχετικά",
    "nav.contact": "Επικοινωνία",
    "nav.language": "Γλώσσα",
    "footer.copy": "Συνεργασία 2greekdevs.gr",
    "home.available": "Διαθέσιμος για νέα έργα",
    "home.hero.line1": "Προγραμματιστής ιστοσελίδων",
    "home.hero.line2a": "δημιουργία",
    "home.hero.clean": "καθαρών",
    "home.hero.line2b": "ιστοσελίδων",
    /* "home.hero.learning": "", Κενό */
    "home.hero.line3": "Unity 3D.",
    "home.cta.work": "Δες τη δουλειά μου",
    "home.cta.contact": "Επικοινωνία",
    "home.toolkit": "Εργαλεία",
    "home.toolkit.title": "Φτιάχνω websites με τις παρακάτω γλώσσες.",
    "home.years": " Απασχόληση με τον κώδικα",
    "home.shipped": "Έργα που παρέδωσα",
    "home.feedback.label": "Σχόλιο πελάτη",
    "home.feedback.quote": "Ο Ευδόκιμος παρέδωσε πέρα από κάθε προσδοκία — καθαρός κώδικας, οξύ μάτι και ήρεμη διαδικασία από την αρχή ως το τέλος.",
    "home.selected": "Ομαδική δουλειά",
    "home.recent": "Πρόσφατα έργα",
    "home.viewall": "Δες όλα",
    "about.eyebrow": "Σχετικά",
    "about.title": "Γεια, είμαι ο Ευδόκιμος.",
    "about.p1.a": "Είμαι ",
    "about.p1.role": "Website Developer",
    "about.p1.b": " με αγάπη στα καθαρά layouts, στο προσεγμένο UI και στα sites που δείχνουν φροντισμένα.",
    "about.p2.a": "Δουλεύω με React και σύγχρονη JavaScript για responsive και προσβάσιμες ιστοσελίδες ",
    "about.skills.web": "Web",
    "about.skills.game": "Παιχνίδια",
    "about.skills.tools": "Εργαλεία",
    "projects.eyebrow": "Portfolio",
    "projects.title": "Έργα",
    "projects.intro": "Ολοκληρωμένα έργα",
    "contact.eyebrow": "Επικοινωνία",
    "contact.title.a": "Ας φτιάξουμε",
    "contact.title.b": "κάτι ",
    "contact.title.good": "καλό.",
    "contact.intro": "Έχεις ένα project στο μυαλό σου, μια ιδέα να δοκιμάσεις ή θες απλώς να πεις ένα γεια; Διάλεξε κανάλι — συνήθως απαντώ μέσα σε μία μέρα.",
    "contact.form.title": "Στείλε μήνυμα",
    "contact.form.subtitle": "Συμπλήρωσε τη φόρμα — το μήνυμα έρχεται κατευθείαν στο inbox μου.",
    "contact.name": "Όνομα",
    "contact.name.ph": "Το όνομά σου",
    "contact.email": "Email",
    "contact.email.ph": "you@gmail.com",
    "contact.message": "Μήνυμα",
    "contact.message.ph": "Πες μου για το project σου...",
    "contact.send": "Αποστολή μηνύματος",
    "fb.eyebrow": "Σχόλια επισκεπτών",
    "fb.title": "Άφησε σχόλιο & βαθμολογία",
    "fb.name": "Το όνομά σου",
    "fb.name.ph": "Γιάννης Παπαδόπουλος π.χ.",
    "fb.rating": "Βαθμολογία",
    "fb.comment": "Σχόλιο",
    "fb.comment.ph": "Αφήστε μου το σχόλιό σας...",
    "fb.submit": "Υποβολή σχολίου",
    "fb.loading": "Φόρτωση σχολίων…",
    "fb.empty": "Κανένα σχόλιο ακόμα — γίνε ο πρώτος.",
    "fb.avg.review": "σχόλιο",
    "fb.avg.reviews": "σχόλια",
    "fb.avg.suffix": "μ.ο.",
    "fb.toast.invalid": "Μη έγκυρα στοιχεία",
    "fb.toast.error": "Αδυναμία υποβολής σχολίου. Δοκίμασε ξανά.",
    "fb.toast.success": "Ευχαριστώ για το σχόλιο!",
    "fb.err.name.required": "Το όνομα είναι υποχρεωτικό",
    "fb.err.name.long": "Το όνομα είναι πολύ μεγάλο",
    "fb.err.rating": "Επίλεξε βαθμολογία",
    "fb.err.comment.required": "Το σχόλιο δεν μπορεί να είναι κενό",
    "fb.err.comment.long": "Το σχόλιο πρέπει να είναι κάτω από 1000 χαρακτήρες",
    "proj.2greekdevs-platform.title": "Περισσότερες πληροφορίες",
    "proj.2greekdevs-platform.desc": "Μια πλατφόρμα πληροφοριών για μια ομάδα developers.",
    "proj.portfolio-site.title": "Προσωπικό Portfolio",
    "proj.portfolio-site.desc": "Η συγκεκριμένη ιστοσελίδα είναι πληροφορίες για μια ομάδα ατόμων developers.",
    "proj.data-pipeline.title": "Python Data Pipeline",
    "proj.data-pipeline.desc": "ETL pipeline που επεξεργάζεται εκατομμύρια εγγραφές καθημερινά με Pandas, με cron και custom dashboards.",
    "proj.embedded-firmware.title": "Embedded Firmware Αισθητήρα",
    "proj.embedded-firmware.desc": "Low-level C firmware για συστοιχία αισθητήρων IoT — αποδοτική διαχείριση μνήμης και real-time δεδομένα.",
    "proj.react-component-lib.title": "Βιβλιοθήκη React Components",
    "proj.react-component-lib.desc": "Εσωτερική design-system βιβλιοθήκη με 40+ προσβάσιμα components, πλήρη TypeScript υποστήριξη και Storybook docs."
  }
};
const LanguageContext = createContext({
  lang: "en",
  setLang: () => {
  },
  t: (k) => k
});
function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("en");
  useEffect(() => {
    try {
      const stored = localStorage.getItem("lang");
      if (stored === "en" || stored === "el") setLangState(stored);
    } catch {
    }
  }, []);
  const setLang = (l) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {
    }
  };
  const t = (key) => translations[lang][key] ?? translations.en[key] ?? key;
  return /* @__PURE__ */ jsx(LanguageContext.Provider, { value: { lang, setLang, t }, children });
}
function useLang() {
  return useContext(LanguageContext);
}
const options = [
  { code: "en", label: "EN", flag: "https://flagcdn.com/w40/gb.png", alt: "English" },
  { code: "el", label: "GR", flag: "https://flagcdn.com/w40/gr.png", alt: "Ελληνικά" }
];
function LanguageSwitcher() {
  const { lang, setLang } = useLang();
  return /* @__PURE__ */ jsx("div", { className: "ml-1 sm:ml-2 flex items-center gap-1 rounded-full border border-border/60 p-1", children: options.map((o) => {
    const active = lang === o.code;
    return /* @__PURE__ */ jsxs(
      "button",
      {
        type: "button",
        onClick: () => setLang(o.code),
        "aria-label": `Switch to ${o.alt}`,
        "aria-pressed": active,
        className: `flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium transition-colors ${active ? "bg-mint/15 text-mint" : "text-muted-foreground hover:text-foreground"}`,
        children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: o.flag,
              alt: o.alt,
              width: 18,
              height: 13,
              className: "h-[13px] w-[18px] rounded-sm object-cover",
              loading: "lazy"
            }
          ),
          /* @__PURE__ */ jsx("span", { className: "hidden sm:inline", children: o.label })
        ]
      },
      o.code
    );
  }) });
}
function Nav() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const links = [
    { to: "/", label: t("nav.home") },
    { to: "/projects", label: t("nav.projects") },
    { to: "/about", label: t("nav.about") },
    { to: "/contact", label: t("nav.contact") }
  ];
  return /* @__PURE__ */ jsxs("header", { className: "sticky top-0 z-50 backdrop-blur-xl bg-background/60 border-b border-border/40", children: [
    /* @__PURE__ */ jsxs("nav", { className: "max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxs(Link, { to: "/", className: "flex items-center gap-2 font-display font-bold text-lg", onClick: () => setOpen(false), children: [
        /* @__PURE__ */ jsx("span", { className: "w-8 h-8 rounded-lg bg-[image:var(--gradient-mint)] flex items-center justify-center text-primary-foreground", children: "EP" }),
        /* @__PURE__ */ jsxs("span", { className: "hidden sm:inline", children: [
          "Eydokimos",
          /* @__PURE__ */ jsx("span", { className: "text-mint", children: "." })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "hidden md:flex items-center gap-2", children: [
        /* @__PURE__ */ jsx("ul", { className: "flex items-center gap-2", children: links.map((l) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
          Link,
          {
            to: l.to,
            activeOptions: { exact: true },
            activeProps: { className: "text-mint" },
            className: "px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors",
            children: l.label
          }
        ) }, l.to)) }),
        /* @__PURE__ */ jsx(LanguageSwitcher, {})
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex md:hidden items-center gap-2", children: [
        /* @__PURE__ */ jsx(LanguageSwitcher, {}),
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            "aria-label": open ? "Close menu" : "Open menu",
            "aria-expanded": open,
            onClick: () => setOpen((v) => !v),
            className: "p-2 rounded-lg text-foreground hover:bg-muted/50 transition-colors",
            children: open ? /* @__PURE__ */ jsx(X, { className: "w-5 h-5" }) : /* @__PURE__ */ jsx(Menu, { className: "w-5 h-5" })
          }
        )
      ] })
    ] }),
    open && /* @__PURE__ */ jsx("div", { className: "md:hidden border-t border-border/40 bg-background/95 backdrop-blur-xl", children: /* @__PURE__ */ jsx("ul", { className: "max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1", children: links.map((l) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
      Link,
      {
        to: l.to,
        activeOptions: { exact: true },
        activeProps: { className: "text-mint bg-muted/30" },
        onClick: () => setOpen(false),
        className: "block px-3 py-2 rounded-lg text-base font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors",
        children: l.label
      }
    ) }, l.to)) }) })
  ] });
}
function Footer() {
  const { t } = useLang();
  return /* @__PURE__ */ jsx("footer", { className: "border-t border-border/40 mt-32", children: /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground", children: /* @__PURE__ */ jsxs("p", { children: [
    "© ",
    (/* @__PURE__ */ new Date()).getFullYear(),
    " Eydokimos Petrakis. ",
    t("footer.copy")
  ] }) }) });
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-7xl font-display font-bold text-mint", children: "404" }),
    /* @__PURE__ */ jsx("h2", { className: "mt-4 text-xl font-semibold", children: "Page not found" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist." }),
    /* @__PURE__ */ jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-xl font-semibold", children: "Something went wrong" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Please try again." }),
    /* @__PURE__ */ jsx("div", { className: "mt-6 flex justify-center gap-2", children: /* @__PURE__ */ jsx(
      "button",
      {
        onClick: () => {
          router2.invalidate();
          reset();
        },
        className: "rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90",
        children: "Try again"
      }
    ) })
  ] }) });
}
const Route$5 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "google-site-verification", content: "VYbR--kURNycO_1tOZ4ZQDl3EY_znnhXl3cO4qCFHNE" },
      { name: "author", content: "Eydokimos Petrakis" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Eydokimos Petrakis" },
      { name: "twitter:card", content: "summary_large_image" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=DM+Sans:wght@400;500;600&display=swap" }
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Eydokimos Petrakis",
          url: "https://greek-dev-spark.lovable.app"
        })
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Eydokimos Petrakis",
          jobTitle: "Website Developer",
          url: "https://greek-dev-spark.lovable.app",
          sameAs: [
            "https://www.linkedin.com/in/master-dev-1191a4321/",
            "https://www.instagram.com/eydokim0s_07/"
          ]
        })
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$5.useRouteContext();
  return /* @__PURE__ */ jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsx(LanguageProvider, { children: /* @__PURE__ */ jsxs("div", { className: "min-h-screen flex flex-col", children: [
    /* @__PURE__ */ jsx(Nav, {}),
    /* @__PURE__ */ jsx("main", { className: "flex-1", children: /* @__PURE__ */ jsx(Outlet, {}) }),
    /* @__PURE__ */ jsx(Footer, {})
  ] }) }) });
}
const BASE_URL = "https://greek-dev-spark.lovable.app";
const Route$4 = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/about", changefreq: "monthly", priority: "0.8" },
          { path: "/projects", changefreq: "weekly", priority: "0.9" },
          { path: "/contact", changefreq: "monthly", priority: "0.7" }
        ];
        const urls = entries.map(
          (e) => [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`
          ].filter(Boolean).join("\n")
        );
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`
        ].join("\n");
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600"
          }
        });
      }
    }
  }
});
const $$splitComponentImporter$3 = () => import("./projects-DKDuxPsZ.js");
const Route$3 = createFileRoute("/projects")({
  head: () => ({
    meta: [{
      title: "Projects — Eydokimos Petrakis | Web & Unity Work"
    }, {
      name: "description",
      content: "Selected websites built by Eydokimos Petrakis with React & Tailwind, plus early Unity 3D experiments and game prototypes."
    }, {
      property: "og:title",
      content: "Projects — Eydokimos Petrakis | Web & Unity Work"
    }, {
      property: "og:description",
      content: "Websites built with React & Tailwind, plus learning projects in Unity 3D."
    }, {
      property: "og:url",
      content: "https://greek-dev-spark.lovable.app/projects"
    }, {
      name: "twitter:title",
      content: "Projects — Eydokimos Petrakis"
    }, {
      name: "twitter:description",
      content: "Websites built with React & Tailwind, plus learning projects in Unity 3D."
    }],
    links: [{
      rel: "canonical",
      href: "https://greek-dev-spark.lovable.app/projects"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./contact-hSGqAPyU.js");
const Route$2 = createFileRoute("/contact")({
  head: () => ({
    meta: [{
      title: "Contact — Eydokimos Petrakis | Get in Touch"
    }, {
      name: "description",
      content: "Reach out to Eydokimos Petrakis for website development, React projects, and collaborations. Available for new work."
    }, {
      property: "og:title",
      content: "Contact — Eydokimos Petrakis | Get in Touch"
    }, {
      property: "og:description",
      content: "Open for new website projects and collaborations — reach out by email, Instagram, or LinkedIn."
    }, {
      property: "og:url",
      content: "https://greek-dev-spark.lovable.app/contact"
    }, {
      name: "twitter:title",
      content: "Contact — Eydokimos Petrakis"
    }, {
      name: "twitter:description",
      content: "Open for new website projects and collaborations."
    }],
    links: [{
      rel: "canonical",
      href: "https://greek-dev-spark.lovable.app/contact"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./about-DP7D5sv4.js");
const Route$1 = createFileRoute("/about")({
  head: () => ({
    meta: [{
      title: "About — Eydokimos Petrakis | Website Developer"
    }, {
      name: "description",
      content: "About Eydokimos Petrakis — a Website Developer in Greece working with React & Tailwind and exploring Unity 3D game development."
    }, {
      property: "og:title",
      content: "About — Eydokimos Petrakis | Website Developer"
    }, {
      property: "og:description",
      content: "Website Developer based in Greece, exploring 3D game development with Unity and C#."
    }, {
      property: "og:url",
      content: "https://greek-dev-spark.lovable.app/about"
    }, {
      name: "twitter:title",
      content: "About — Eydokimos Petrakis"
    }, {
      name: "twitter:description",
      content: "Website Developer based in Greece, exploring 3D game development with Unity."
    }],
    links: [{
      rel: "canonical",
      href: "https://greek-dev-spark.lovable.app/about"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./index-CKVN0M8U.js");
const Route = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "Eydokimos Petrakis — Website Developer"
    }, {
      name: "description",
      content: "Portfolio of Eydokimos Petrakis, a Website Developer crafting sites with React and other languages."
    }, {
      property: "og:title",
      content: "Eydokimos Petrakis — Website Developer"
    }, {
      property: "og:description",
      content: "Portfolio of Eydokimos Petrakis, a Website Developer crafting sites with React and other languages."
    }, {
      property: "og:url",
      content: "https://greek-dev-spark.lovable.app/"
    }, {
      name: "twitter:title",
      content: "Eydokimos Petrakis — Website Developer"
    }, {
      name: "twitter:description",
      content: "Portfolio of Eydokimos Petrakis, a Website Developer crafting sites with React and other languages."
    }],
    links: [{
      rel: "canonical",
      href: "https://greek-dev-spark.lovable.app/"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const SitemapDotxmlRoute = Route$4.update({
  id: "/sitemap.xml",
  path: "/sitemap.xml",
  getParentRoute: () => Route$5
});
const ProjectsRoute = Route$3.update({
  id: "/projects",
  path: "/projects",
  getParentRoute: () => Route$5
});
const ContactRoute = Route$2.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$5
});
const AboutRoute = Route$1.update({
  id: "/about",
  path: "/about",
  getParentRoute: () => Route$5
});
const IndexRoute = Route.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$5
});
const rootRouteChildren = {
  IndexRoute,
  AboutRoute,
  ContactRoute,
  ProjectsRoute,
  SitemapDotxmlRoute
};
const routeTree = Route$5._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  router as r,
  useLang as u
};
