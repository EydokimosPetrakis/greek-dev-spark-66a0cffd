import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { p as projects, P as ProjectCard } from "./projects-BLRv-Blt.js";
import { useState, useEffect } from "react";
import { Star, Loader2, Send, ArrowRight, Code2, Terminal, Sparkles } from "lucide-react";
import { z } from "zod";
import { s as supabase } from "./client-BD5b4BrE.js";
import { toast } from "sonner";
import { u as useLang } from "./router-P6VkrDdG.js";
import "@supabase/supabase-js";
import "@tanstack/react-query";
const makeSchema = (t) => z.object({
  name: z.string().trim().min(1, t("fb.err.name.required")).max(80, t("fb.err.name.long")),
  rating: z.number().int().min(1, t("fb.err.rating")).max(5),
  comment: z.string().trim().min(1, t("fb.err.comment.required")).max(1e3, t("fb.err.comment.long"))
});
function FeedbackSection() {
  const { t } = useLang();
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  useEffect(() => {
    let mounted = true;
    (async () => {
      const { data, error } = await supabase.from("feedbacks").select("*").order("created_at", { ascending: false }).limit(12);
      if (mounted) {
        if (!error && data) setItems(data);
        setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);
  const submit = async (e) => {
    e.preventDefault();
    const parsed = makeSchema(t).safeParse({ name, comment, rating });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? t("fb.toast.invalid"));
      return;
    }
    setSubmitting(true);
    const { data, error } = await supabase.from("feedbacks").insert(parsed.data).select().single();
    setSubmitting(false);
    if (error) {
      toast.error(t("fb.toast.error"));
      return;
    }
    setItems((prev) => [data, ...prev].slice(0, 12));
    setName("");
    setComment("");
    setRating(0);
    toast.success(t("fb.toast.success"));
  };
  const avg = items.length > 0 ? (items.reduce((s, i) => s + i.rating, 0) / items.length).toFixed(1) : null;
  return /* @__PURE__ */ jsxs("section", { className: "mt-24 sm:mt-32", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-end justify-between mb-8 gap-4 flex-wrap", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("span", { className: "text-xs uppercase tracking-widest text-mint font-medium", children: t("fb.eyebrow") }),
        /* @__PURE__ */ jsx("h2", { className: "text-3xl sm:text-4xl font-display font-bold mt-2", children: t("fb.title") })
      ] }),
      avg && /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
        /* @__PURE__ */ jsx("div", { className: "flex", children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ jsx(
          Star,
          {
            className: `w-4 h-4 ${i < Math.round(Number(avg)) ? "fill-mint text-mint" : "text-muted-foreground/40"}`
          },
          i
        )) }),
        /* @__PURE__ */ jsxs("span", { children: [
          avg,
          " ",
          t("fb.avg.suffix"),
          " · ",
          items.length,
          " ",
          items.length === 1 ? t("fb.avg.review") : t("fb.avg.reviews")
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-5 gap-4", children: [
      /* @__PURE__ */ jsxs(
        "form",
        {
          onSubmit: submit,
          className: "lg:col-span-2 p-6 rounded-2xl bg-surface border border-border/60 flex flex-col gap-4",
          children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "text-xs uppercase tracking-widest text-muted-foreground", children: t("fb.name") }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  value: name,
                  onChange: (e) => setName(e.target.value),
                  maxLength: 80,
                  placeholder: t("fb.name.ph"),
                  className: "mt-2 w-full bg-muted/40 border border-border/40 rounded-lg px-3 py-2 text-sm outline-none focus:border-mint/60 transition-colors"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "text-xs uppercase tracking-widest text-muted-foreground", children: t("fb.rating") }),
              /* @__PURE__ */ jsxs("div", { className: "mt-2 flex items-center gap-1", children: [
                [1, 2, 3, 4, 5].map((n) => {
                  const active = n <= (hover || rating);
                  return /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      onMouseEnter: () => setHover(n),
                      onMouseLeave: () => setHover(0),
                      onClick: () => setRating(n),
                      "aria-label": `Rate ${n} star${n > 1 ? "s" : ""}`,
                      className: "p-1 transition-transform hover:scale-110",
                      children: /* @__PURE__ */ jsx(
                        Star,
                        {
                          className: `w-7 h-7 ${active ? "fill-mint text-mint" : "text-muted-foreground/40"}`
                        }
                      )
                    },
                    n
                  );
                }),
                rating > 0 && /* @__PURE__ */ jsxs("span", { className: "ml-2 text-sm text-muted-foreground", children: [
                  rating,
                  "/5"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "text-xs uppercase tracking-widest text-muted-foreground", children: t("fb.comment") }),
              /* @__PURE__ */ jsx(
                "textarea",
                {
                  value: comment,
                  onChange: (e) => setComment(e.target.value),
                  maxLength: 1e3,
                  rows: 4,
                  placeholder: t("fb.comment.ph"),
                  className: "mt-2 w-full bg-muted/40 border border-border/40 rounded-lg px-3 py-2 text-sm outline-none focus:border-mint/60 transition-colors resize-none"
                }
              ),
              /* @__PURE__ */ jsxs("div", { className: "mt-1 text-xs text-muted-foreground text-right", children: [
                comment.length,
                "/1000"
              ] })
            ] }),
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "submit",
                disabled: submitting,
                className: "group inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[image:var(--gradient-mint)] text-primary-foreground font-medium hover:shadow-[var(--shadow-glow)] transition-shadow disabled:opacity-60",
                children: [
                  submitting ? /* @__PURE__ */ jsx(Loader2, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ jsx(Send, { className: "w-4 h-4" }),
                  t("fb.submit")
                ]
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4 content-start", children: loading ? /* @__PURE__ */ jsx("div", { className: "sm:col-span-2 p-8 rounded-2xl bg-surface border border-border/60 text-muted-foreground text-sm", children: t("fb.loading") }) : items.length === 0 ? /* @__PURE__ */ jsx("div", { className: "sm:col-span-2 p-8 rounded-2xl bg-surface border border-border/60 text-muted-foreground text-sm", children: t("fb.empty") }) : items.map((f) => /* @__PURE__ */ jsxs(
        "article",
        {
          className: "p-5 rounded-2xl bg-surface border border-border/60 flex flex-col gap-3",
          children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsx("div", { className: "font-display font-semibold", children: f.name }),
              /* @__PURE__ */ jsx("div", { className: "flex", children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ jsx(
                Star,
                {
                  className: `w-4 h-4 ${i < f.rating ? "fill-mint text-mint" : "text-muted-foreground/30"}`
                },
                i
              )) })
            ] }),
            /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap break-words", children: f.comment }),
            /* @__PURE__ */ jsx("div", { className: "text-xs text-muted-foreground/70", children: new Date(f.created_at).toLocaleDateString() })
          ]
        },
        f.id
      )) })
    ] })
  ] });
}
const skills = ["HTML", "CSS", "JavaScript", "React"];
function Index() {
  const {
    t
  } = useLang();
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured).slice(0, 4);
  return /* @__PURE__ */ jsxs("div", { className: "max-w-6xl mx-auto px-6 pt-16 sm:pt-24", children: [
    /* @__PURE__ */ jsxs("section", { className: "relative", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-mint font-medium mb-6", children: [
        /* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-mint animate-glow" }),
        t("home.available")
      ] }),
      /* @__PURE__ */ jsxs("h1", { className: "text-5xl sm:text-7xl lg:text-8xl font-display font-bold leading-[0.95] max-w-5xl", children: [
        t("home.hero.line1"),
        /* @__PURE__ */ jsx("br", {}),
        t("home.hero.line2a"),
        " ",
        /* @__PURE__ */ jsx("span", { className: "text-mint", children: t("home.hero.clean") }),
        " ",
        t("home.hero.line2b"),
        /* @__PURE__ */ jsx("br", {})
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mt-10 flex flex-wrap gap-4", children: [
        /* @__PURE__ */ jsxs(Link, { to: "/projects", className: "group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[image:var(--gradient-mint)] text-primary-foreground font-medium hover:shadow-[var(--shadow-glow)] transition-shadow", children: [
          t("home.cta.work"),
          /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform" })
        ] }),
        /* @__PURE__ */ jsx(Link, { to: "/contact", className: "inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border hover:border-mint/60 text-foreground font-medium transition-colors", children: t("home.cta.contact") })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "mt-24 sm:mt-32 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[180px] gap-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "sm:col-span-2 lg:col-span-2 lg:row-span-2 p-7 rounded-2xl bg-surface border border-border/60 flex flex-col justify-between", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-mint text-sm", children: [
          /* @__PURE__ */ jsx(Code2, { className: "w-4 h-4" }),
          " ",
          t("home.toolkit")
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { className: "text-2xl sm:text-3xl font-display font-semibold mb-5", children: t("home.toolkit.title") }),
          /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2", children: skills.map((s) => /* @__PURE__ */ jsx("span", { className: "px-3 py-1.5 rounded-lg bg-muted/60 border border-border/40 text-sm font-medium", children: s }, s)) })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "hidden" }),
      /* @__PURE__ */ jsxs("div", { className: "p-6 rounded-2xl bg-surface border border-border/60 flex flex-col justify-between", children: [
        /* @__PURE__ */ jsx(Terminal, { className: "w-5 h-5 text-mint" }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("div", { className: "text-3xl font-display font-bold", children: "5+" }),
          /* @__PURE__ */ jsx("div", { className: "text-sm text-muted-foreground", children: t("home.years") })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "p-6 rounded-2xl bg-surface border border-border/60 flex flex-col justify-between", children: [
        /* @__PURE__ */ jsx(Sparkles, { className: "w-5 h-5 text-mint" }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("div", { className: "text-3xl font-display font-bold", children: "2+" }),
          /* @__PURE__ */ jsx("div", { className: "text-sm text-muted-foreground", children: t("home.shipped") })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "mt-24 sm:mt-32", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-end justify-between mb-8", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { className: "text-xs uppercase tracking-widest text-mint font-medium", children: t("home.selected") }),
          /* @__PURE__ */ jsx("h2", { className: "text-3xl sm:text-4xl font-display font-bold mt-2", children: t("home.recent") })
        ] }),
        /* @__PURE__ */ jsxs(Link, { to: "/projects", className: "text-sm text-mint hover:underline inline-flex items-center gap-1", children: [
          t("home.viewall"),
          " ",
          /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-4 auto-rows-fr", children: [
        featured.map((p) => /* @__PURE__ */ jsx("div", { className: "lg:col-span-2 lg:row-span-2", children: /* @__PURE__ */ jsx(ProjectCard, { project: p, size: "lg" }) }, p.slug)),
        rest.slice(0, 2).map((p) => /* @__PURE__ */ jsx(ProjectCard, { project: p }, p.slug))
      ] })
    ] }),
    /* @__PURE__ */ jsx(FeedbackSection, {})
  ] });
}
export {
  Index as component
};
