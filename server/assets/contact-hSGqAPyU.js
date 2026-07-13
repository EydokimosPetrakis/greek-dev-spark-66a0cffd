import { jsx, jsxs } from "react/jsx-runtime";
import { Send, Instagram, Linkedin, ArrowUpRight } from "lucide-react";
import * as React from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cva } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import { u as useLang } from "./router-P6VkrDdG.js";
import "@tanstack/react-query";
import "@tanstack/react-router";
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
const Input = React.forwardRef(
  ({ className, type, ...props }, ref) => {
    return /* @__PURE__ */ jsx(
      "input",
      {
        type,
        className: cn(
          "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        ),
        ref,
        ...props
      }
    );
  }
);
Input.displayName = "Input";
const Textarea = React.forwardRef(
  ({ className, ...props }, ref) => {
    return /* @__PURE__ */ jsx(
      "textarea",
      {
        className: cn(
          "flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        ),
        ref,
        ...props
      }
    );
  }
);
Textarea.displayName = "Textarea";
const labelVariants = cva(
  "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
);
const Label = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(LabelPrimitive.Root, { ref, className: cn(labelVariants(), className), ...props }));
Label.displayName = LabelPrimitive.Root.displayName;
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
const Button = React.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return /* @__PURE__ */ jsx(Comp, { className: cn(buttonVariants({ variant, size, className })), ref, ...props });
  }
);
Button.displayName = "Button";
const FORMSPREE_ACTION = "https://formspree.io/f/xnjklnbw";
const channels = [{
  icon: Instagram,
  label: "Instagram",
  value: "instagram/eydokimos",
  href: "https://www.instagram.com/eydokim0s_07/"
}, {
  icon: Linkedin,
  label: "LinkedIn",
  value: "Eydokimos Petrakis",
  href: "http://linkedin.com/in/master-dev-1191a4321"
}];
function ContactPage() {
  const {
    t
  } = useLang();
  return /* @__PURE__ */ jsxs("div", { className: "max-w-4xl mx-auto px-6 pt-16 sm:pt-24 pb-24", children: [
    /* @__PURE__ */ jsx("span", { className: "text-xs uppercase tracking-widest text-mint font-medium", children: t("contact.eyebrow") }),
    /* @__PURE__ */ jsxs("h1", { className: "mt-3 text-5xl sm:text-7xl font-display font-bold leading-[0.95]", children: [
      t("contact.title.a"),
      /* @__PURE__ */ jsx("br", {}),
      t("contact.title.b"),
      /* @__PURE__ */ jsx("span", { className: "text-mint", children: t("contact.title.good") })
    ] }),
    /* @__PURE__ */ jsx("p", { className: "mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed", children: t("contact.intro") }),
    /* @__PURE__ */ jsxs("form", { action: FORMSPREE_ACTION, method: "POST", className: "mt-12 p-6 sm:p-8 rounded-2xl bg-surface border border-border/60 space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h2", { className: "font-display text-2xl font-semibold", children: t("contact.form.title") }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-1", children: t("contact.form.subtitle") })
      ] }),
      /* @__PURE__ */ jsx("input", { type: "text", name: "_gotcha", className: "hidden", tabIndex: -1, autoComplete: "off" }),
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx(Label, { htmlFor: "name", children: t("contact.name") }),
          /* @__PURE__ */ jsx(Input, { id: "name", name: "name", type: "text", required: true, maxLength: 100, placeholder: t("contact.name.ph") })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx(Label, { htmlFor: "email", children: t("contact.email") }),
          /* @__PURE__ */ jsx(Input, { id: "email", name: "email", type: "email", required: true, maxLength: 255, placeholder: t("contact.email.ph") })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsx(Label, { htmlFor: "message", children: t("contact.message") }),
        /* @__PURE__ */ jsx(Textarea, { id: "message", name: "message", required: true, maxLength: 2e3, rows: 6, placeholder: t("contact.message.ph") })
      ] }),
      /* @__PURE__ */ jsxs(Button, { type: "submit", className: "bg-mint text-background hover:bg-mint/90", children: [
        /* @__PURE__ */ jsx(Send, { className: "w-4 h-4" }),
        t("contact.send")
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto", children: channels.map((c) => /* @__PURE__ */ jsxs("a", { href: c.href, target: "_blank", rel: "noreferrer", className: "group p-6 rounded-2xl bg-surface border border-border/60 hover:border-mint/50 transition-colors", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsx(c.icon, { className: "w-5 h-5 text-mint" }),
        /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4 text-muted-foreground group-hover:text-mint group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-6 text-sm text-muted-foreground", children: c.label }),
      /* @__PURE__ */ jsx("div", { className: "font-display text-lg font-semibold", children: c.value })
    ] }, c.label)) })
  ] });
}
export {
  ContactPage as component
};
