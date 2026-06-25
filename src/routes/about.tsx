import { createFileRoute } from "@tanstack/react-router";
import { useLang } from "@/i18n/LanguageContext";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Eydokimos Petrakis | Website Developer" },
      { name: "description", content: "About Eydokimos Petrakis — a Website Developer in Greece working with React & Tailwind and exploring Unity 3D game development." },
      { property: "og:title", content: "About — Eydokimos Petrakis | Website Developer" },
      { property: "og:description", content: "Website Developer based in Greece, exploring 3D game development with Unity and C#." },
      { property: "og:url", content: "https://greek-dev-spark.lovable.app/about" },
      { name: "twitter:title", content: "About — Eydokimos Petrakis" },
      { name: "twitter:description", content: "Website Developer based in Greece, exploring 3D game development with Unity." },
    ],
    links: [{ rel: "canonical", href: "https://greek-dev-spark.lovable.app/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { t } = useLang();
  const skills = [
    { group: t("about.skills.web"), items: ["HTML", "CSS", "TailwindCSS", "JavaScript", "React"] },
    { group: t("about.skills.game"), items: ["Unity", "C#", "3D Modeling"] },
    { group: t("about.skills.tools"), items: ["Git", "VS Code", "Figma"] },
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 pt-16 sm:pt-24">
      <span className="text-xs uppercase tracking-widest text-mint font-medium">{t("about.eyebrow")}</span>
      <h1 className="mt-3 text-5xl sm:text-6xl font-display font-bold">{t("about.title")}</h1>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="md:col-span-2 space-y-5 text-lg text-muted-foreground leading-relaxed">
          <p>
            {t("about.p1.a")}
            <span className="text-foreground font-medium">{t("about.p1.role")}</span>
            {t("about.p1.b")}
          </p>
          <p>
            {t("about.p2.a")}
            <span className="text-foreground font-medium">{t("about.p2.unity")}</span>
            {t("about.p2.and")}
            <span className="text-foreground font-medium">{t("about.p2.cs")}</span>
            {t("about.p2.b")}
          </p>
          <p>{t("about.p3")}</p>
        </div>

        <aside className="space-y-6">
          {skills.map((g) => (
            <div key={g.group}>
              <h3 className="text-sm uppercase tracking-widest text-mint mb-3">{g.group}</h3>
              <ul className="space-y-1.5">
                {g.items.map((s) => (
                  <li key={s} className="text-foreground">{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}
