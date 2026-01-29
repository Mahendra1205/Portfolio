import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const steps = [
  {
    title: "Started Engineering in AI & ML",
    body: "Pursuing BE in CSE (Artificial Intelligence & Machine Learning) at Maharaja Institute of Technology Mysore.",
    year: "2023",
  },
  {
    title: "Hackathon & Projects",
    body: "Built 'AgriMitra' at IMPULSE hackathon and developed predictive ML models.",
    year: "2025",
  },
  {
    title: "Leadership & Volunteering",
    body: "Led 'Namma Mysuru, Swacha Mysuru' campaign (70+ team) and headed the COSMIC editorial board.",
    year: "2025",
  },
];

export default function About() {
  return (
    <div className="relative" data-testid="page-about">


      <div className="relative mx-auto w-full max-w-6xl px-5 py-10 md:px-8 md:py-16">
        <Header
          eyebrow="About"
          title="My Journey"
          description="A look into my background, project milestones, and professional growth."
        />

        <div className="mt-10 grid gap-10 md:grid-cols-2 items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="glass rounded-3xl border border-white/10 p-6"
            data-testid="card-about-bio"
          >

            <div className="mt-2 text-2xl font-semibold tracking-tight" data-testid="text-about-name">
              Hi, I’m Mahendra K
            </div>
            <div className="mt-3 text-sm leading-relaxed text-muted-foreground" data-testid="text-about-bio">
              I build intelligent systems that solve real problems. I love blending data science with clean engineering, and I’m always learning new architectures.
            </div>

            <div className="mt-5 flex flex-wrap gap-2" data-testid="row-about-badges">
              <Badge className="glass border-white/10 text-neon-cyan" data-testid="badge-about-1">
                Python
              </Badge>
              <Badge className="glass border-white/10 text-neon-cyan" data-testid="badge-about-2">
                ML/AI
              </Badge>
              <Badge className="glass border-white/10 text-neon-cyan" data-testid="badge-about-3">
                Leadership
              </Badge>
              <Badge className="glass border-white/10 text-neon-cyan" data-testid="badge-about-4">
                Analytical Thinking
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
                  <Badge className="glass border-white/10 font-mono text-neon-cyan" data-testid={`badge-about-year-${idx}`}>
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
