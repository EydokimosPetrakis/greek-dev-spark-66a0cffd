import { jsxs, jsx } from "react/jsx-runtime";
import { ArrowUpRight } from "lucide-react";
import { u as useLang } from "./router-P6VkrDdG.js";
function ProjectCard({ project, size = "md" }) {
  const { t } = useLang();
  const tTitleKey = `proj.${project.slug}.title`;
  const tDescKey = `proj.${project.slug}.desc`;
  const title = t(tTitleKey) === tTitleKey ? project.title : t(tTitleKey);
  const description = t(tDescKey) === tDescKey ? project.description : t(tDescKey);
  const padding = size === "lg" ? "p-8 sm:p-10" : size === "sm" ? "p-5" : "p-6 sm:p-7";
  const titleSize = size === "lg" ? "text-3xl sm:text-4xl" : size === "sm" ? "text-lg" : "text-xl";
  const Wrapper = project.link ? "a" : "div";
  const wrapperProps = project.link ? { href: project.link, target: "_blank", rel: "noreferrer" } : {};
  return /* @__PURE__ */ jsxs(
    Wrapper,
    {
      ...wrapperProps,
      className: `group relative flex flex-col justify-between h-full ${padding} rounded-2xl bg-surface border border-border/60 hover:border-mint/50 transition-all duration-300 overflow-hidden`,
      children: [
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none",
            style: { background: "radial-gradient(circle at top right, color-mix(in oklab, var(--mint) 12%, transparent), transparent 60%)" }
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-4 mb-3", children: [
            /* @__PURE__ */ jsx("span", { className: "text-xs uppercase tracking-widest text-mint font-medium", children: project.year }),
            project.link && /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-5 h-5 text-muted-foreground group-hover:text-mint group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" })
          ] }),
          /* @__PURE__ */ jsx("h3", { className: `${titleSize} font-display font-semibold mb-2`, children: title }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: description })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "relative flex flex-wrap gap-2 mt-5", children: project.tags.map((t2) => /* @__PURE__ */ jsx(
          "span",
          {
            className: "text-xs px-2.5 py-1 rounded-md bg-muted/60 text-muted-foreground border border-border/40",
            children: t2
          },
          t2
        )) })
      ]
    }
  );
}
const projects = [
  {
    slug: "2greekdevs-platform",
    title: "More info",
    description: "An information platform for a team of developers.",
    tags: ["React"],
    year: "2025",
    link: "https://2greekdevs.gr",
    featured: true
  },
  {
    slug: "portfolio-site",
    title: "Personal Portfolio",
    description: "This site. A bento-style portfolio built with TanStack Start, React 19, and a custom design system.",
    tags: ["React", "TypeScript"],
    year: "2025"
  }
  /*
    {
      slug: "data-pipeline",
      title: "Python Data Pipeline",
      description:
        "ETL pipeline processing millions of rows daily with Pandas, scheduled via cron and monitored with custom dashboards.",
      tags: ["Python", "Pandas", "PostgreSQL"],
      year: "2024",
    },
    {
      slug: "embedded-firmware",
      title: "Embedded Sensor Firmware",
      description:
        "Low-level C firmware for an IoT sensor array — efficient memory management and real-time data acquisition.",
      tags: ["C", "Embedded", "IoT"],
      year: "2024",
    },
  
    {
      slug: "react-component-lib",
      title: "React Component Library",
      description:
        "Internal design-system library with 40+ accessible components, full TypeScript support, and Storybook docs.",
      tags: ["React", "TypeScript", "Storybook"],
      year: "2023",
    },
    */
];
export {
  ProjectCard as P,
  projects as p
};
