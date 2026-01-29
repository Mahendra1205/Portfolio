import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

const data = [
  {
    role: "GradeBoard Agent",
    company: "Agentic AI System",
    timeframe: "Project",
    stack: ["Agentic AI", "FastAPI", "SQLite", "Dashboard"],
    bullets: [
      "Developed an AI agent that interprets user intent to execute CRUD and analytical operations autonomously.",
      "Designed a layered architecture (UI → AI Agent → FastAPI Backend → SQLite) with real-time analytics.",
      "Implemented interactive dashboards to support data-driven academic decision-making.",
    ],
  },
  {
    role: "Cricket Player Prediction",
    company: "ML Project",
    timeframe: "2025",
    stack: ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
    bullets: [
      "Collaborated to build an ML model predicting player performance using historical match data.",
      "Utilized Python ecosystem (Pandas, NumPy, Scikit-learn) for data processing and model training.",
      "Analyzed historical data to improve prediction accuracy.",
    ],
  },
  {
    role: "AgriMitra",
    company: "IMPULSE Hackathon",
    timeframe: "05/2025",
    stack: ["HTML", "CSS", "Web Dev", "Teamwork"],
    bullets: [
      "Created a webpage called 'AgriMitra' during a hackathon by SJBIT, Bangalore.",
      "Achieved Top 15 placement among competing teams.",
      "Collaborated in a team of 4 to design and implement the frontend.",
    ],
  },
];

export default function Experience() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="relative" data-testid="page-experience">


      <div className="relative mx-auto w-full max-w-6xl px-5 py-10 md:px-8 md:py-16">
        <Header
          eyebrow="Portfolio"
          title="My Projects"
          description="A showcase of AI/ML projects, academic management systems, and web experiments."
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
                    <div className="text-sm font-mono text-neon-cyan" data-testid={`text-experience-time-${idx}`}>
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
                          className="glass border-white/10 text-neon-cyan"
                          data-testid={`badge-experience-${idx}-${s.toLowerCase()}`}
                        >
                          {s}
                        </Badge>
                      ))}
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 text-foreground/80 transition-transform ${isOpen ? "rotate-180" : "rotate-0"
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
                              className="glass border-white/10 text-neon-cyan"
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
