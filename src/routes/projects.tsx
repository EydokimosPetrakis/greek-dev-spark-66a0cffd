import { createFileRoute } from "@tanstack/react-router";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { useLang } from "@/i18n/LanguageContext";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Eydokimos Petrakis | Web & Unity Work" },
      { name: "description", content: "Selected websites built by Eydokimos Petrakis with React & Tailwind, plus early Unity 3D experiments and game prototypes." },
      { property: "og:title", content: "Projects — Eydokimos Petrakis | Web & Unity Work" },
      { property: "og:description", content: "Websites built with React & Tailwind, plus learning projects in Unity 3D." },
      { property: "og:url", content: "https://greek-dev-spark.lovable.app/projects" },
      { name: "twitter:title", content: "Projects — Eydokimos Petrakis" },
      { name: "twitter:description", content: "Websites built with React & Tailwind, plus learning projects in Unity 3D." },
    ],
    links: [{ rel: "canonical", href: "https://greek-dev-spark.lovable.app/projects" }],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const { t } = useLang();
  return (
    <div className="max-w-7xl mx-auto px-6 pt-16 sm:pt-24">
      <header className="max-w-3xl">
        <span className="text-xs uppercase tracking-widest text-mint font-medium">{t("projects.eyebrow")}</span>
        <h1 className="mt-3 text-5xl sm:text-6xl font-display font-bold">{t("projects.title")}</h1>
        <p className="mt-5 text-lg text-muted-foreground leading-relaxed">{t("projects.intro")}</p>
      </header>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-fr">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </div>
  );
}
