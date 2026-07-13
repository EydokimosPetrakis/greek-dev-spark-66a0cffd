import { jsxs, jsx } from "react/jsx-runtime";
import { u as useLang } from "./router-P6VkrDdG.js";
import "@tanstack/react-query";
import "@tanstack/react-router";
import "react";
import "lucide-react";
function AboutPage() {
  const {
    t
  } = useLang();
  const skills = [{
    group: t("about.skills.web"),
    items: ["HTML", "CSS", "JavaScript", "React"]
  }, {
    group: t("about.skills.tools"),
    items: ["Git", "VS Code"]
  }];
  return /* @__PURE__ */ jsxs("div", { className: "max-w-5xl mx-auto px-6 pt-16 sm:pt-24", children: [
    /* @__PURE__ */ jsx("span", { className: "text-xs uppercase tracking-widest text-mint font-medium", children: t("about.eyebrow") }),
    /* @__PURE__ */ jsx("h1", { className: "mt-3 text-5xl sm:text-6xl font-display font-bold", children: t("about.title") }),
    /* @__PURE__ */ jsxs("div", { className: "mt-10 grid grid-cols-1 md:grid-cols-3 gap-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-2 space-y-5 text-lg text-muted-foreground leading-relaxed", children: [
        /* @__PURE__ */ jsxs("p", { children: [
          t("about.p1.a"),
          /* @__PURE__ */ jsx("span", { className: "text-foreground font-medium", children: t("about.p1.role") }),
          t("about.p1.b")
        ] }),
        /* @__PURE__ */ jsx("p", { children: t("about.p2.a") })
      ] }),
      /* @__PURE__ */ jsx("aside", { className: "space-y-6", children: skills.map((g) => /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h3", { className: "text-sm uppercase tracking-widest text-mint mb-3", children: g.group }),
        /* @__PURE__ */ jsx("ul", { className: "space-y-1.5", children: g.items.map((s) => /* @__PURE__ */ jsx("li", { className: "text-foreground", children: s }, s)) })
      ] }, g.group)) })
    ] })
  ] });
}
export {
  AboutPage as component
};
