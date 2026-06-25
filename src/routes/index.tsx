import { createFileRoute, Link } from "@tanstack/react-router";
import { ProjectCard } from "@/components/ProjectCard";
import { FeedbackSection } from "@/components/FeedbackSection";
import { projects } from "@/data/projects";
import { ArrowRight, Code2, Sparkles, Star, Terminal } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Eydokimos Petrakis — Website Developer & Unity 3D" },
      { name: "description", content: "Portfolio of Eydokimos Petrakis, a Website Developer crafting modern React & Tailwind sites and learning Unity 3D game development." },
      { property: "og:title", content: "Eydokimos Petrakis — Website Developer & Unity 3D" },
      { property: "og:description", content: "Portfolio of Eydokimos Petrakis, a Website Developer crafting modern React & Tailwind sites and learning Unity 3D game development." },
      { property: "og:url", content: "https://greek-dev-spark.lovable.app/" },
      { name: "twitter:title", content: "Eydokimos Petrakis — Website Developer & Unity 3D" },
      { name: "twitter:description", content: "Portfolio of Eydokimos Petrakis, a Website Developer crafting modern React & Tailwind sites and learning Unity 3D game development." },
    ],
    links: [{ rel: "canonical", href: "https://greek-dev-spark.lovable.app/" }],
  }),
  component: Index,
});

const skills = ["HTML", "CSS", "TailwindCSS", "JavaScript", "React", "Unity", "C#"];

function Index() {
  const { t } = useLang();
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-6 pt-16 sm:pt-24">
      {/* HERO */}
      <section className="relative">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-mint font-medium mb-6">
          <span className="w-2 h-2 rounded-full bg-mint animate-glow" />
          {t("home.available")}
        </div>
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-display font-bold leading-[0.95] max-w-5xl">
          {t("home.hero.line1")}<br />
          {t("home.hero.line2a")} <span className="text-mint">{t("home.hero.clean")}</span> {t("home.hero.line2b")}<br />
          <span className="italic font-light">{t("home.hero.learning")}</span> {t("home.hero.line3")}
        </h1>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[image:var(--gradient-mint)] text-primary-foreground font-medium hover:shadow-[var(--shadow-glow)] transition-shadow"
          >
            {t("home.cta.work")}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border hover:border-mint/60 text-foreground font-medium transition-colors"
          >
            {t("home.cta.contact")}
          </Link>
        </div>
      </section>

      {/* BENTO GRID */}
      <section className="mt-24 sm:mt-32 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[180px] gap-4">
        <div className="sm:col-span-2 lg:col-span-2 lg:row-span-2 p-7 rounded-2xl bg-surface border border-border/60 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-mint text-sm">
            <Code2 className="w-4 h-4" /> {t("home.toolkit")}
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-display font-semibold mb-5">
              {t("home.toolkit.title")}
            </h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1.5 rounded-lg bg-muted/60 border border-border/40 text-sm font-medium"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="hidden"></div>

        <div className="p-6 rounded-2xl bg-surface border border-border/60 flex flex-col justify-between">
          <Terminal className="w-5 h-5 text-mint" />
          <div>
            <div className="text-3xl font-display font-bold">5+</div>
            <div className="text-sm text-muted-foreground">{t("home.years")}</div>
          </div>
        </div>
        <div className="p-6 rounded-2xl bg-surface border border-border/60 flex flex-col justify-between">
          <Sparkles className="w-5 h-5 text-mint" />
          <div>
            <div className="text-3xl font-display font-bold">20+</div>
            <div className="text-sm text-muted-foreground">{t("home.shipped")}</div>
          </div>
        </div>
        <div className="sm:col-span-2 p-6 rounded-2xl bg-surface border border-border/60 flex flex-col justify-between gap-3">
          <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-mint text-mint" />
            ))}
            <span className="ml-2 text-xs uppercase tracking-widest text-muted-foreground">{t("home.feedback.label")}</span>
          </div>
          <p className="text-base sm:text-lg leading-relaxed">
            <span className="text-mint">"</span>
            {t("home.feedback.quote")}
            <span className="text-mint">"</span>
          </p>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="mt-24 sm:mt-32">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs uppercase tracking-widest text-mint font-medium">{t("home.selected")}</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold mt-2">{t("home.recent")}</h2>
          </div>
          <Link to="/projects" className="text-sm text-mint hover:underline inline-flex items-center gap-1">
            {t("home.viewall")} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 auto-rows-fr">
          {featured.map((p) => (
            <div key={p.slug} className="lg:col-span-2 lg:row-span-2">
              <ProjectCard project={p} size="lg" />
            </div>
          ))}
          {rest.slice(0, 2).map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      <FeedbackSection />
    </div>
  );
}
