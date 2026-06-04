import { createFileRoute } from "@tanstack/react-router";
import { Mail, Instagram, Linkedin, ArrowUpRight, Send, Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Eydokimos Petrakis" },
      { name: "description", content: "Get in touch with Eydokimos Petrakis for full-stack development projects." },
      { property: "og:title", content: "Contact — Eydokimos Petrakis" },
      { property: "og:description", content: "Open for new projects and collaborations." },
    ],
  }),
  component: ContactPage,
});

// 🔧 Replace with your ngrok URL pointing at XAMPP, e.g.
// "https://abc123.ngrok-free.app/contact.php"
const XAMPP_ENDPOINT = "http://localhost/contact.php";

const RECIPIENT = "petrakhs.bpl@gmail.com";
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(RECIPIENT)}`;

const channels = [
  { icon: Mail, label: "Email", value: RECIPIENT, href: GMAIL_COMPOSE },
  { icon: Instagram, label: "Instagram", value: "instagram/eydokimos", href: "https://www.instagram.com/eydokim0s_07/" },
  { icon: Linkedin, label: "LinkedIn", value: "Eydokimos Petrakis", href: "https://www.linkedin.com/in/master-dev-1191a4321" },
];

function ContactPage() {
  const [username, setUsername] = useState("");
  const [gmail, setGmail] = useState("");
  const [paragraph, setParagraph] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    try {
      const res = await fetch(XAMPP_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: username, email: gmail, message: paragraph }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) throw new Error(data?.error || "Request failed");
      toast.success("Message sent successfully!", {
        description: "I'll get back to you soon.",
        duration: 10000,
      });
      setUsername(""); setGmail(""); setParagraph("");
    } catch {
      toast.error("Failed to send message", {
        description: "Please try again later or email me directly.",
        duration: 10000,
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 pt-16 sm:pt-24 pb-24">
      <span className="text-xs uppercase tracking-widest text-mint font-medium">Contact</span>
      <h1 className="mt-3 text-5xl sm:text-7xl font-display font-bold leading-[0.95]">
        Let's build<br />something <span className="text-mint">good.</span>
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
        Have a project in mind, an idea you want to test, or just want to say hi?
        Pick a channel — I usually reply within a day.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-12 p-6 sm:p-8 rounded-2xl bg-surface border border-border/60 space-y-6"
      >
        <div>
          <h2 className="font-display text-2xl font-semibold">Send a message</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Fill in the form below — your message goes straight to my inbox.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input
              id="username"
              required
              maxLength={100}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Your name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="gmail">Gmail</Label>
            <Input
              id="gmail"
              type="email"
              required
              maxLength={255}
              value={gmail}
              onChange={(e) => setGmail(e.target.value)}
              placeholder="you@gmail.com"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="paragraph">Paragraph</Label>
          <Textarea
            id="paragraph"
            required
            maxLength={2000}
            rows={6}
            value={paragraph}
            onChange={(e) => setParagraph(e.target.value)}
            placeholder="Tell me about your project..."
          />
        </div>

        <Button type="submit" disabled={sending} className="bg-mint text-background hover:bg-mint/90">
          {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          {sending ? "Sending..." : "Send message"}
        </Button>
      </form>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {channels.map((c) => (
          <a
            key={c.label}
            href={c.href}
            target="_blank"
            rel="noreferrer"
            className="group p-6 rounded-2xl bg-surface border border-border/60 hover:border-mint/50 transition-colors"
          >
            <div className="flex items-center justify-between">
              <c.icon className="w-5 h-5 text-mint" />
              <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-mint group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
            </div>
            <div className="mt-6 text-sm text-muted-foreground">{c.label}</div>
            <div className="font-display text-lg font-semibold">{c.value}</div>
          </a>
        ))}
      </div>
    </div>
  );
}
