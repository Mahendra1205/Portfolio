import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const schools = [
  {
    name: "University of Neon",
    degree: "B.S. Computer Science",
    time: "2018 \u2192 2022",
    notes: ["HCI + graphics focus", "Led a design club", "Built a WebGL capstone"],
  },
  {
    name: "Synth Bootcamp",
    degree: "Creative Dev Program",
    time: "2020",
    notes: ["Motion systems", "Prototyping", "Rapid shipping"],
  },
  {
    name: "Self-taught",
    degree: "Internet University",
    time: "Always",
    notes: ["Docs diving", "Reverse engineering", "Open-source learning"],
  },
];

export default function Education() {
  return (
    <div className="relative" data-testid="page-education">
      <div className="absolute inset-0 grid-glow" />

      <div className="relative mx-auto w-full max-w-6xl px-5 py-10 md:px-8 md:py-16">
        <Header
          eyebrow="Education"
          title="Where the skills were forged"
          description="A carousel of milestones with tilt-ish energy and glow."
        />

        <div className="mt-10" data-testid="carousel-education">
          <Carousel opts={{ align: "start" }}>
            <CarouselContent>
              {schools.map((s, idx) => (
                <CarouselItem key={s.name} className="md:basis-1/2" data-testid={`slide-education-${idx}`}>
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ rotateX: 2, rotateY: -2, y: -4 }}
                    className="glass rounded-3xl border border-white/10 p-6"
                    style={{ transformStyle: "preserve-3d" }}
                    data-testid={`card-education-${idx}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-xl font-semibold tracking-tight" data-testid={`text-education-name-${idx}`}>
                          {s.name}
                        </div>
                        <div className="mt-1 text-sm text-muted-foreground" data-testid={`text-education-degree-${idx}`}>
                          {s.degree}
                        </div>
                      </div>
                      <Badge className="glass border-white/10 font-mono" data-testid={`badge-education-time-${idx}`}>
                        {s.time}
                      </Badge>
                    </div>

                    <ul className="mt-4 space-y-2 text-sm text-muted-foreground" data-testid={`list-education-notes-${idx}`}>
                      {s.notes.map((n, ni) => (
                        <li key={n} className="flex gap-2" data-testid={`row-education-note-${idx}-${ni}`}>
                          <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-neon-pink" />
                          <span>{n}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious data-testid="button-education-prev" />
            <CarouselNext data-testid="button-education-next" />
          </Carousel>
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
