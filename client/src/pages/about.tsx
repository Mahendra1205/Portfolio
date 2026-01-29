import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const steps = [
  {
    title: "I started with curiosity",
    body: "Tinkering, remixing, breaking things on purpose \u2014 then learning why it broke.",
    year: "2019",
  },
  {
    title: "Fell in love with UI motion",
    body: "Design that moves earns attention. Design that feels earns trust.",
    year: "2021",
  },
  {
    title: "Now I build loud + clear",
    body: "Cyberpunk visuals, but with readable hierarchy and real product thinking.",
    year: "Now",
  },
];

export default function About() {
  return (
    <div className="relative" data-testid="page-about">
      <div className="absolute inset-0 grid-glow" />

      <div className="relative mx-auto w-full max-w-6xl px-5 py-10 md:px-8 md:py-16">
        <Header
          eyebrow="About"
          title="A timeline of the glow-up"
          description="A quick story arc \u2014 the pieces that shaped my work style and taste."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-[1fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="glass rounded-3xl border border-white/10 p-6"
            data-testid="card-about-bio"
          >
            <div className="text-sm font-mono text-muted-foreground" data-testid="text-about-kicker">
              vibe check
            </div>
            <div className="mt-2 text-2xl font-semibold tracking-tight" data-testid="text-about-name">
              Hi, I\u2019m Your Name
            </div>
            <div className="mt-3 text-sm leading-relaxed text-muted-foreground" data-testid="text-about-bio">
              I build interfaces that feel like music: rhythm, tension, release. I love neon
              gradients, glassy surfaces, and motion that responds like it\u2019s alive.
            </div>

            <div className="mt-5 flex flex-wrap gap-2" data-testid="row-about-badges">
              <Badge className="glass border-white/10" data-testid="badge-about-1">
                React
              </Badge>
              <Badge className="glass border-white/10" data-testid="badge-about-2">
                Motion
              </Badge>
              <Badge className="glass border-white/10" data-testid="badge-about-3">
                Design Systems
              </Badge>
              <Badge className="glass border-white/10" data-testid="badge-about-4">
                Three.js (soon)
              </Badge>
            </div>
          </motion.div>

          <div className="space-y-4" data-testid="stack-about-timeline">
            {steps.map((s, idx) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="glass rounded-3xl border border-white/10 p-5"
                data-testid={`card-about-step-${idx}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="text-base font-semibold" data-testid={`text-about-step-title-${idx}`}>
                    {s.title}
                  </div>
                  <Badge className="glass border-white/10 font-mono" data-testid={`badge-about-year-${idx}`}>
                    {s.year}
                  </Badge>
                </div>
                <div className="mt-2 text-sm text-muted-foreground" data-testid={`text-about-step-body-${idx}`}>
                  {s.body}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3" data-testid="grid-about-stats">
          <GlowCard title="Craft" body="Clean hierarchy + loud visuals." testId="card-about-craft" />
          <GlowCard title="Motion" body="Micro-interactions everywhere." testId="card-about-motion" />
          <GlowCard title="Systems" body="Reusable styles, consistent vibe." testId="card-about-systems" />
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

function GlowCard({
  title,
  body,
  testId,
}: {
  title: string;
  body: string;
  testId: string;
}) {
  return (
    <Card
      className="glass rounded-3xl border border-white/10 p-5"
      data-testid={testId}
    >
      <div className="text-base font-semibold" data-testid={`${testId}-title`}>
        {title}
      </div>
      <div className="mt-2 text-sm text-muted-foreground" data-testid={`${testId}-body`}>
        {body}
      </div>
    </Card>
  );
}
