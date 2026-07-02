import { createFileRoute } from "@tanstack/react-router";
import { Mail, Instagram, Linkedin, ArrowUpRight, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useLang } from "@/i18n/LanguageContext";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Eydokimos Petrakis | Get in Touch" },
      { name: "description", content: "Reach out to Eydokimos Petrakis for website development, React projects, and collaborations. Available for new work." },
      { property: "og:title", content: "Contact — Eydokimos Petrakis | Get in Touch" },
      { property: "og:description", content: "Open for new website projects and collaborations — reach out by email, Instagram, or LinkedIn." },
      { property: "og:url", content: "https://greek-dev-spark.lovable.app/contact" },
      { name: "twitter:title", content: "Contact — Eydokimos Petrakis" },
      { name: "twitter:description", content: "Open for new website projects and collaborations." },
    ],
    links: [{ rel: "canonical", href: "https://greek-dev-spark.lovable.app/contact" }],
  }),
  component: ContactPage,
});

const RECIPIENT = "masterdev679@gmail.com";
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(RECIPIENT)}`;
const FORMSPREE_ACTION = "https://formspree.io/f/mykaawey";

const channels = [
  { icon: Mail, label: "Email", value: RECIPIENT, href: GMAIL_COMPOSE},
  { icon: Instagram, label: "Instagram", value: "instagram/eydokimos", href: "https://www.instagram.com/eydokim0s_07/" },
  { icon: Linkedin, label: "LinkedIn", value: "Eydokimos Petrakis", href: "https://www.linkedin.com/in/master-dev-1191a4321/" },
];

function ContactPage() {
  const { t } = useLang();
  return (
    <div className="max-w-4xl mx-auto px-6 pt-16 sm:pt-24 pb-24">
      <span className="text-xs uppercase tracking-widest text-mint font-medium">{t("contact.eyebrow")}</span>
      <h1 className="mt-3 text-5xl sm:text-7xl font-display font-bold leading-[0.95]">
        {t("contact.title.a")}<br />{t("contact.title.b")}<span className="text-mint">{t("contact.title.good")}</span>
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
        {t("contact.intro")}
      </p>

      <form
        action={FORMSPREE_ACTION}
        method="POST"
        className="mt-12 p-6 sm:p-8 rounded-2xl bg-surface border border-border/60 space-y-6"
      >
        <div>
          <h2 className="font-display text-2xl font-semibold">{t("contact.form.title")}</h2>
          <p className="text-sm text-muted-foreground mt-1">
            {t("contact.form.subtitle")}
          </p>
        </div>

        <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="name">{t("contact.name")}</Label>
            <Input
              id="name"
              name="name"
              type="text"
              required
              maxLength={100}
              placeholder={t("contact.name.ph")}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">{t("contact.email")}</Label>
            <Input
              id="email"
              name="email"
              type="email"
              required
              maxLength={255}
              placeholder={t("contact.email.ph")}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="message">{t("contact.message")}</Label>
          <Textarea
            id="message"
            name="message"
            required
            maxLength={2000}
            rows={6}
            placeholder={t("contact.message.ph")}
          />
        </div>

        <Button type="submit" className="bg-mint text-background hover:bg-mint/90">
          <Send className="w-4 h-4" />
          {t("contact.send")}
        </Button>
      </form>


      <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {channels.map((c) => {
          const isEmail = c.label === "Email";
          const cardInner = (
            <>
              <div className="flex items-center justify-between">
                <c.icon className="w-5 h-5 text-mint" />
                <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-mint group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
              </div>
              <div className="mt-6 text-sm text-muted-foreground">{c.label}</div>
              <div className="font-display text-lg font-semibold">{c.value}</div>
            </>
          );

          if (isEmail) {
            return (
              <form
                key={c.label}
                action={FORMSPREE_ACTION}
                method="POST"
                className="mt-12 p-6 sm:p-8 rounded-2xl bg-surface border border-border/60 space-y-6"
              >
                <input type="hidden" name="name" value="Contact page — Email button" />
                <input type="hidden" name="email" value={RECIPIENT} />
                <input type="hidden" name="message" value="Quick contact request sent from the Email button on the contact page." />
                <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />
                <button
                  type="submit"
                  className="group w-full text-left cursor-pointer"
                >
                  {cardInner}
                </button>
              </form>
            );
          }

          return (
            <a
              key={c.label}
              href={c.href}
              target="_blank"
              rel="noreferrer"
              className="group p-6 rounded-2xl bg-surface border border-border/60 hover:border-mint/50 transition-colors"
            >
              {cardInner}
            </a>
          );
        })}
      </div>

    </div>
  );
}

