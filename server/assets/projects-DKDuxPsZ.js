import { jsxs, jsx } from "react/jsx-runtime";
import { p as projects, P as ProjectCard } from "./projects-BLRv-Blt.js";
import { u as useLang } from "./router-P6VkrDdG.js";
import "lucide-react";
import "@tanstack/react-query";
import "@tanstack/react-router";
import "react";
function ProjectsPage() {
  const {
    t
  } = useLang();
  return /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-6 pt-16 sm:pt-24", children: [
    /* @__PURE__ */ jsxs("header", { className: "max-w-3xl", children: [
      /* @__PURE__ */ jsx("span", { className: "text-xs uppercase tracking-widest text-mint font-medium", children: t("projects.eyebrow") }),
      /* @__PURE__ */ jsx("h1", { className: "mt-3 text-5xl sm:text-6xl font-display font-bold", children: t("projects.title") }),
      /* @__PURE__ */ jsx("p", { className: "mt-5 text-lg text-muted-foreground leading-relaxed", children: t("projects.intro") })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-fr", children: projects.map((p) => /* @__PURE__ */ jsx(ProjectCard, { project: p }, p.slug)) })
  ] });
}
export {
  ProjectsPage as component
};
