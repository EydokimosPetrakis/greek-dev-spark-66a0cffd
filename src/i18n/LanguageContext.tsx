import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "el";

type Dict = Record<string, string>;

const translations: Record<Lang, Dict> = {
  en: {
    // Nav
    "nav.home": "Home",
    "nav.projects": "Projects",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.language": "Language",

    // Footer
    "footer.copy": "Crafted with care.",

    // Home
    "home.available": "Available for new projects",
    "home.hero.line1": "Website Developer",
    "home.hero.line2a": "building",
    "home.hero.clean": "clean",
    "home.hero.line2b": "sites &",
    "home.hero.learning": "learning",
    "home.hero.line3": "Unity 3D.",
    "home.cta.work": "See my work",
    "home.cta.contact": "Get in touch",
    "home.toolkit": "Toolkit",
    "home.toolkit.title": "Website craft, learning 3D.",
    "home.years": "Years writing code",
    "home.shipped": "Shipped projects",
    "home.feedback.label": "Client feedback",
    "home.feedback.quote":
      "Eydokimos delivered beyond expectations — clean code, sharp eye, and a calm process from start to ship.",
    "home.selected": "Team work",
    "home.recent": "Recent projects",
    "home.viewall": "View all",

    // About
    "about.eyebrow": "About",
    "about.title": "Hey, I'm Eydokimos.",
    "about.p1.a": "I'm a ",
    "about.p1.role": "Website Developer",
    "about.p1.b": " who cares about clean layouts, sharp UI, and sites that feel considered.",
    "about.p2.a": "I work with React, Tailwind and modern JavaScript to ship responsive, accessible websites — and right now I'm spending my evenings learning ",
    "about.p2.unity": "Unity",
    "about.p2.and": " and ",
    "about.p2.cs": "C#",
    "about.p2.b": " to build my first 3D game.",
    "about.p3": "I'm based in Greece and open to web projects, freelance gigs, and collabs on small indie game ideas.",
    "about.skills.web": "Web",
    "about.skills.game": "Game Dev",
    "about.skills.tools": "Tools",

    // Projects
    "projects.eyebrow": "Portfolio",
    "projects.title": "Projects",
    "projects.intro": "A working archive — websites I've built and small Unity 3D experiments along the way.",
    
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
    "fb.name.ph": "Jane Doe",
    "fb.rating": "Rating",
    "fb.comment": "Comment",
    "fb.comment.ph": "Tell me what you think…",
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
    "proj.2greekdevs-platform.desc": "Full-stack web platform for a developer collective — services, portfolio, and client onboarding flows.",
    "proj.portfolio-site.title": "Personal Portfolio",
    "proj.portfolio-site.desc": "This site. A bento-style portfolio built with TanStack Start, React 19, and a custom design system.",
    "proj.data-pipeline.title": "Python Data Pipeline",
    "proj.data-pipeline.desc": "ETL pipeline processing millions of rows daily with Pandas, scheduled via cron and monitored with custom dashboards.",
    "proj.embedded-firmware.title": "Embedded Sensor Firmware",
    "proj.embedded-firmware.desc": "Low-level C firmware for an IoT sensor array — efficient memory management and real-time data acquisition.",
    "proj.react-component-lib.title": "React Component Library",
    "proj.react-component-lib.desc": "Internal design-system library with 40+ accessible components, full TypeScript support, and Storybook docs.",
  },
  /* Ελληνικά */
  el: {
    "nav.home": "Αρχική",
    "nav.projects": "Έργα",
    "nav.about": "Σχετικά",
    "nav.contact": "Επικοινωνία",
    "nav.language": "Γλώσσα",

    "footer.copy": "Φτιαγμένο με μεράκι.",

    "home.available": "Διαθέσιμος για νέα έργα",
    "home.hero.line1": "Website Developer",
    "home.hero.line2a": "φτιάχνω",
    "home.hero.clean": "καθαρά",
    "home.hero.line2b": "sites &",
    /* "home.hero.learning": "", Κενό */
    "home.hero.line3": "Unity 3D.",
    "home.cta.work": "Δες τη δουλειά μου",
    "home.cta.contact": "Επικοινωνία",
    "home.toolkit": "Εργαλεία",
    "home.toolkit.title": "Φτιάχνω websites με τις παρακάτω γλώσσες.",
    "home.years": " Απασχόληση με τον κώδικα",
    "home.shipped": "Έργα που παρέδωσα",
    "home.feedback.label": "Σχόλιο πελάτη",
    "home.feedback.quote":
      "Ο Ευδόκιμος παρέδωσε πέρα από κάθε προσδοκία — καθαρός κώδικας, οξύ μάτι και ήρεμη διαδικασία από την αρχή ως το τέλος.",
    "home.selected": "Ομαδική δουλειά",
    "home.recent": "Πρόσφατα έργα",
    "home.viewall": "Δες όλα",

    "about.eyebrow": "Σχετικά",
    "about.title": "Γεια, είμαι ο Ευδόκιμος.",
    "about.p1.a": "Είμαι ",
    "about.p1.role": "Website Developer",
    "about.p1.b": " με αγάπη στα καθαρά layouts, στο προσεγμένο UI και στα sites που δείχνουν φροντισμένα.",
    "about.p2.a": "Δουλεύω με React, Tailwind και σύγχρονη JavaScript για responsive, προσβάσιμες ιστοσελίδες — και αυτό το διάστημα τα βράδια μαθαίνω ",
    "about.p2.unity": "Unity",
    "about.p2.and": " και ",
    "about.p2.cs": "C#",
    "about.p2.b": " για να φτιάξω το πρώτο μου 3D παιχνίδι.",
    "about.p3": "Ζω στην Ελλάδα και είμαι ανοιχτός για web έργα, freelance δουλειές και συνεργασίες σε μικρά indie games.",
    "about.skills.web": "Web",
    "about.skills.game": "Παιχνίδια",
    "about.skills.tools": "Εργαλεία",

    "projects.eyebrow": "Portfolio",
    "projects.title": "Έργα",
    "projects.intro": "Ένα ζωντανό αρχείο — sites που έχω φτιάξει και μικρά πειράματα σε Unity 3D.",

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
    "fb.name.ph": "Γιάννης Παπαδόπουλος",
    "fb.rating": "Βαθμολογία",
    "fb.comment": "Σχόλιο",
    "fb.comment.ph": "Πες μου τι σκέφτεσαι…",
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
    "proj.2greekdevs-platform.desc": "Full-stack web πλατφόρμα για μια ομάδα developers — υπηρεσίες, portfolio και onboarding πελατών.",
    "proj.portfolio-site.title": "Προσωπικό Portfolio",
    "proj.portfolio-site.desc": "Αυτή η σελίδα. Ένα bento portfolio φτιαγμένο με TanStack Start, React 19 και custom design system.",
    "proj.data-pipeline.title": "Python Data Pipeline",
    "proj.data-pipeline.desc": "ETL pipeline που επεξεργάζεται εκατομμύρια εγγραφές καθημερινά με Pandas, με cron και custom dashboards.",
    "proj.embedded-firmware.title": "Embedded Firmware Αισθητήρα",
    "proj.embedded-firmware.desc": "Low-level C firmware για συστοιχία αισθητήρων IoT — αποδοτική διαχείριση μνήμης και real-time δεδομένα.",
    "proj.react-component-lib.title": "Βιβλιοθήκη React Components",
    "proj.react-component-lib.desc": "Εσωτερική design-system βιβλιοθήκη με 40+ προσβάσιμα components, πλήρη TypeScript υποστήριξη και Storybook docs.",
  },
};

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (key: string) => string };

const LanguageContext = createContext<Ctx>({
  lang: "en",
  setLang: () => {},
  t: (k) => k,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("lang");
      if (stored === "en" || stored === "el") setLangState(stored);
    } catch {}
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };

  const t = (key: string) => translations[lang][key] ?? translations.en[key] ?? key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}
