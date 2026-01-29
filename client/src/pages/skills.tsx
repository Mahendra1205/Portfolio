import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const skills = [
  { group: "Core", items: ["React", "TypeScript", "Tailwind", "State"] },
  { group: "Motion", items: ["Framer Motion", "Micro-interactions", "Transitions"] },
  { group: "3D", items: ["Three.js", "R3F", "Shaders"] },
  { group: "Craft", items: ["Typography", "Layout", "Design Systems"] },
];

export default function Skills() {
  return (
    <div className="relative" data-testid="page-skills">
      <div className="absolute inset-0 grid-glow" />

      <div className="relative mx-auto w-full max-w-6xl px-5 py-10 md:px-8 md:py-16">
        <Header
          eyebrow="Skills"
          title="The stack that makes it glow"
          description="A grid of skills with hover energy and tiny moments of delight."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2" data-testid="grid-skills">
          {skills.map((g, idx) => (
            <motion.div
              key={g.group}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="glass rounded-3xl border border-white/10 p-5"
              whileHover={{ y: -3 }}
              data-testid={`card-skillgroup-${idx}`}
            >
              <div className="flex items-center justify-between">
                <div className="text-base font-semibold" data-testid={`text-skillgroup-title-${idx}`}>
                  {g.group}
                </div>
                <Badge className="glass border-white/10 font-mono" data-testid={`badge-skillgroup-count-${idx}`}>
                  {g.items.length}
                </Badge>
              </div>

              <div className="mt-3 flex flex-wrap gap-2" data-testid={`row-skillgroup-items-${idx}`}>
                {g.items.map((s) => (
                  <span
                    key={s}
                    className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-foreground/90 transition-colors hover:bg-white/10"
                    data-testid={`pill-skill-${s.toLowerCase().replaceAll(" ", "-")}`}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 glass rounded-3xl border border-white/10 p-6" data-testid="card-skill-sphere">
          <div className="text-sm font-mono text-muted-foreground" data-testid="text-skill-sphere-kicker">
            optional 3D
          </div>
          <div className="mt-2 text-xl font-semibold" data-testid="text-skill-sphere-title">
            Rotating skill sphere (coming next)
          </div>
          <div className="mt-2 text-sm text-muted-foreground" data-testid="text-skill-sphere-body">
            We can swap this panel for a real R3F canvas once you\u2019re happy with the vibe.
          </div>
        </div>
      </div>
    </div>
  );
}

function Header({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-2xl" data-testid={`header-${eyebrow.toLowerCase()}`}>
      <div className="text-sm font-mono text-muted-foreground" data-testid={`text-${eyebrow.toLowerCase()}-eyebrow`}>
        {eyebrow}
      </div>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl" data-testid={`text-${eyebrow.toLowerCase()}-title`}>
        <span className="gradient-text neon-text">{title}</span>
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base" data-testid={`text-${eyebrow.toLowerCase()}-description`}>
        {description}
      </p>
    </div>
  );
}
