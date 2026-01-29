import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

const data = [
  {
    role: "Frontend Engineer",
    company: "Neon Studio",
    timeframe: "2024 \u2192 Now",
    stack: ["React", "TypeScript", "Motion", "Design Systems"],
    bullets: [
      "Built a component system that scaled from 0 \u2192 40+ screens.",
      "Improved performance by trimming heavy UI patterns and optimizing render paths.",
      "Created motion guidelines so interactions feel consistent across the app.",
    ],
  },
  {
    role: "Creative Developer",
    company: "Holo Labs",
    timeframe: "2022 \u2192 2024",
    stack: ["Three.js", "WebGL", "UX", "Prototyping"],
    bullets: [
      "Prototyped 3D hero sections and interactive product demos.",
      "Worked closely with design to translate concepts into shippable UI.",
      "Built reusable animation primitives for quick iteration.",
    ],
  },
  {
    role: "UI Engineer",
    company: "Synth Apps",
    timeframe: "2021 \u2192 2022",
    stack: ["React", "Tailwind", "Accessibility", "Testing"],
    bullets: [
      "Shipped a responsive dashboard used by thousands of users.",
      "Improved accessibility by standardizing semantics and focus states.",
      "Led UI refactors that reduced visual bugs and CSS bloat.",
    ],
  },
];

export default function Experience() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="relative" data-testid="page-experience">
      <div className="absolute inset-0 grid-glow" />

      <div className="relative mx-auto w-full max-w-6xl px-5 py-10 md:px-8 md:py-16">
        <Header
          eyebrow="Experience"
          title="Timeline, but make it neon"
          description="Expandable roles with the tech stack and impact highlights."
        />

        <div className="mt-10 grid gap-4" data-testid="list-experience">
          {data.map((item, idx) => {
            const isOpen = open === idx;

            return (
              <motion.div
                key={item.role + item.company}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="glass rounded-3xl border border-white/10"
                data-testid={`card-experience-${idx}`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                  data-testid={`button-toggle-experience-${idx}`}
                >
                  <div>
                    <div className="text-sm font-mono text-muted-foreground" data-testid={`text-experience-time-${idx}`}>
                      {item.timeframe}
                    </div>
                    <div className="mt-1 text-xl font-semibold tracking-tight" data-testid={`text-experience-role-${idx}`}>
                      {item.role}
                    </div>
                    <div className="mt-1 text-sm text-muted-foreground" data-testid={`text-experience-company-${idx}`}>
                      {item.company}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="hidden flex-wrap justify-end gap-1.5 md:flex" data-testid={`row-experience-badges-${idx}`}>
                      {item.stack.slice(0, 3).map((s) => (
                        <Badge
                          key={s}
                          className="glass border-white/10"
                          data-testid={`badge-experience-${idx}-${s.toLowerCase()}`}
                        >
                          {s}
                        </Badge>
                      ))}
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 text-foreground/80 transition-transform ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                      strokeWidth={2.2}
                      data-testid={`icon-experience-chevron-${idx}`}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                      data-testid={`panel-experience-${idx}`}
                    >
                      <div className="px-5 pb-5">
                        <div className="flex flex-wrap gap-2" data-testid={`row-experience-full-badges-${idx}`}>
                          {item.stack.map((s) => (
                            <Badge
                              key={s}
                              className="glass border-white/10"
                              data-testid={`badge-experience-full-${idx}-${s.toLowerCase()}`}
                            >
                              {s}
                            </Badge>
                          ))}
                        </div>

                        <ul className="mt-4 space-y-2 text-sm text-muted-foreground" data-testid={`list-experience-bullets-${idx}`}>
                          {item.bullets.map((b, bi) => (
                            <li key={b} className="flex gap-2" data-testid={`row-experience-bullet-${idx}-${bi}`}>
                              <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-neon-cyan" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5">
                          <Button
                            variant="outline"
                            className="glass border-white/15 text-foreground hover:bg-white/10"
                            data-testid={`button-experience-cta-${idx}`}
                          >
                            View case study (mock)
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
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
