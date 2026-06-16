import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Eydokimos Petrakis" },
      { name: "description", content: "About Eydokimos Petrakis, Website Developer working with React & Tailwind and learning Unity 3D." },
      { property: "og:title", content: "About — Eydokimos Petrakis" },
      { property: "og:description", content: "Website Developer based in Greece, exploring 3D game dev with Unity." },
    ],
  }),
  component: AboutPage,
});

const skills = [
  { group: "Web", items: ["HTML", "CSS", "TailwindCSS", "JavaScript", "React"] },
  { group: "Game Dev", items: ["Unity", "C#", "3D Modeling (learning)"] },
  { group: "Tools", items: ["Git", "VS Code", "Figma"] },
];

function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 pt-16 sm:pt-24">
      <span className="text-xs uppercase tracking-widest text-mint font-medium">About</span>
      <h1 className="mt-3 text-5xl sm:text-6xl font-display font-bold">
        Hey, I'm Eydokimos.
      </h1>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="md:col-span-2 space-y-5 text-lg text-muted-foreground leading-relaxed">
          <p>
            I'm a <span className="text-foreground font-medium">Website Developer</span> who
            cares about clean layouts, sharp UI, and sites that feel considered.
          </p>
          <p>
            I work with React, Tailwind and modern JavaScript to ship responsive, accessible
            websites — and right now I'm spending my evenings learning{" "}
            <span className="text-foreground font-medium">Unity</span> and{" "}
            <span className="text-foreground font-medium">C#</span> to build my first 3D game.
          </p>
          <p>
            I'm based in Greece and open to web projects, freelance gigs, and collabs on small
            indie game ideas.
          </p>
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
