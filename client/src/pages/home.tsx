import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles } from "lucide-react";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)" },
};

function Orb() {
  return (
    <div
      className="relative mx-auto aspect-square w-[min(420px,74vw)]"
      data-testid="panel-hero-orb"
    >
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,.32),transparent_55%),radial-gradient(circle_at_60%_70%,rgba(0,255,255,.16),transparent_55%),linear-gradient(135deg,rgba(0,255,255,.35),rgba(175,65,255,.28),rgba(255,51,204,.24))] blur-[0.3px]" />
      <div className="absolute inset-0 rounded-full opacity-70 blur-2xl bg-[conic-gradient(from_210deg,rgba(0,255,255,.55),rgba(175,65,255,.4),rgba(255,51,204,.42),rgba(185,255,74,.35),rgba(0,255,255,.55))]" />
      <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(0,0,0,.0),rgba(0,0,0,.45)),linear-gradient(180deg,rgba(255,255,255,.08),rgba(255,255,255,.02))] border border-white/15 shadow-[0_0_0_1px_rgba(0,0,0,.25)_inset]" />
      <div className="absolute -inset-10 rounded-full opacity-40 blur-3xl bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,255,.25),transparent_55%)]" />
      <div className="absolute inset-0 rounded-full dot-grid" />
      <div className="absolute inset-0 rounded-full scanlines" />

      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 26, ease: "linear", repeat: Infinity }}
      />

      <motion.div
        className="absolute inset-0 rounded-full animate-floaty"
        style={{ willChange: "transform" }}
      />
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative overflow-hidden" data-testid="page-home">
      <div className="absolute inset-0 grid-glow" />
      <div className="absolute inset-0 dot-grid" />

      <header className="relative mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 md:px-8">
        <div className="flex items-center gap-3" data-testid="brand">
          <div
            className="h-9 w-9 rounded-xl glass glow-ring grid place-items-center"
            data-testid="img-logo"
          >
            <Sparkles className="h-4 w-4 text-neon-cyan" strokeWidth={2.2} />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-wide" data-testid="text-brand-name">
              Neon Rave
            </div>
            <div
              className="text-xs text-muted-foreground font-mono"
              data-testid="text-brand-tag"
            >
              portfolio.exe
            </div>
          </div>
        </div>

        <nav className="hidden items-center gap-1 md:flex" data-testid="nav-primary">
          <NavLink href="/about" label="About" />
          <NavLink href="/experience" label="Experience" />
          <NavLink href="/skills" label="Skills" />
          <NavLink href="/education" label="Education" />
          <NavLink href="/contact" label="Contact" />
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            variant="outline"
            className="glass border-white/15 text-foreground hover:bg-white/10"
            data-testid="button-view-work"
          >
            <Link href="/experience">View work</Link>
          </Button>
          <Button
            asChild
            className="btn-neon bg-white/10 text-foreground border border-white/15 hover:bg-white/15"
            data-testid="button-contact"
          >
            <Link href="/contact">
              Contact
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </header>

      <main className="relative mx-auto w-full max-w-6xl px-5 pb-18 pt-8 md:px-8 md:pb-24 md:pt-14">
        <div className="grid items-center gap-10 md:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-7"
          >
            <motion.div variants={item} className="flex flex-wrap items-center gap-2">
              <Badge
                className="glass border-white/15 text-foreground"
                data-testid="badge-status"
              >
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-neon-lime" />
                Available for collabs
              </Badge>
              <Badge
                variant="secondary"
                className="glass border-white/10 text-foreground"
                data-testid="badge-role"
              >
                Creative dev \u00b7 UI motion \u00b7 3D vibes
              </Badge>
            </motion.div>

            <motion.h1
              variants={item}
              className="text-balance text-4xl font-semibold tracking-tight md:text-6xl"
              data-testid="text-hero-title"
            >
              Building
              <span className="gradient-text neon-text"> loud</span>,
              <span className="gradient-text neon-text"> glowing</span> experiences.
            </motion.h1>

            <motion.p
              variants={item}
              className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg"
              data-testid="text-hero-subtitle"
            >
              Gen\u2011Z rave energy, cyberpunk polish. I design and ship interfaces with
              motion, depth, and a little chaos \u2014 without losing clarity.
            </motion.p>

            <motion.div
              variants={item}
              className="flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Button
                asChild
                className="btn-neon glass border-white/15 hover:bg-white/10"
                data-testid="button-cta-primary"
              >
                <Link href="/contact">Let\u2019s build something</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="glass border-white/15 text-foreground hover:bg-white/10"
                data-testid="button-cta-secondary"
              >
                <Link href="/skills">See my stack</Link>
              </Button>
            </motion.div>

            <motion.div
              variants={item}
              className="grid grid-cols-2 gap-3 md:grid-cols-4"
              data-testid="grid-metrics"
            >
              <Stat label="Projects" value="18+" testId="stat-projects" />
              <Stat label="Experiments" value="42" testId="stat-experiments" />
              <Stat label="Collabs" value="10" testId="stat-collabs" />
              <Stat label="Ship speed" value="Fast" testId="stat-speed" />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-md"
          >
            <div className="glass rounded-3xl border border-white/12 p-5 md:p-6" data-testid="card-hero">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold" data-testid="text-hero-card-title">
                    Live preview
                  </div>
                  <div
                    className="text-xs text-muted-foreground font-mono"
                    data-testid="text-hero-card-subtitle"
                  >
                    neon object \u00b7 ambient glow
                  </div>
                </div>
                <div className="text-xs text-muted-foreground" data-testid="text-hero-card-hint">
                  drag? soon
                </div>
              </div>
              <div className="mt-5">
                <Orb />
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2" data-testid="grid-hero-tags">
                <MiniTag label="React" />
                <MiniTag label="Motion" />
                <MiniTag label="3D" />
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3" data-testid="grid-feature-cards">
          <FeatureCard
            title="Motion-first UI"
            body="Transitions, hover physics, and scroll reveals. Everything feels alive."
            chip="Framer Motion"
            testId="card-feature-motion"
          />
          <FeatureCard
            title="Neon glass system"
            body="A reusable glass + glow style that keeps the chaos consistent."
            chip="Design system"
            testId="card-feature-glass"
          />
          <FeatureCard
            title="Polished performance"
            body="Optimized layouts and lightweight components for smooth vibes on mobile."
            chip="Vite + React"
            testId="card-feature-performance"
          />
        </div>
      </main>

      <footer className="relative mx-auto w-full max-w-6xl px-5 pb-10 md:px-8">
        <div className="flex flex-col gap-2 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
          <div className="text-xs text-muted-foreground" data-testid="text-footer-left">
            \u00a9 {new Date().getFullYear()} Neon Rave Portfolio
          </div>
          <div className="text-xs text-muted-foreground" data-testid="text-footer-right">
            Built in the browser. Shipped in the real world.
          </div>
        </div>
      </footer>
    </div>
  );
}

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Button
      asChild
      variant="ghost"
      className="text-foreground/80 hover:text-foreground hover:bg-white/10"
      data-testid={`link-nav-${label.toLowerCase()}`}
    >
      <Link href={href}>{label}</Link>
    </Button>
  );
}

function Stat({
  label,
  value,
  testId,
}: {
  label: string;
  value: string;
  testId: string;
}) {
  return (
    <div className="glass rounded-2xl border border-white/10 px-4 py-3" data-testid={testId}>
      <div className="text-xs text-muted-foreground" data-testid={`${testId}-label`}>
        {label}
      </div>
      <div className="mt-1 text-lg font-semibold tracking-tight" data-testid={`${testId}-value`}>
        {value}
      </div>
    </div>
  );
}

function MiniTag({ label }: { label: string }) {
  return (
    <div
      className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-center text-xs text-foreground/90"
      data-testid={`tag-${label.toLowerCase()}`}
    >
      {label}
    </div>
  );
}

function FeatureCard({
  title,
  body,
  chip,
  testId,
}: {
  title: string;
  body: string;
  chip: string;
  testId: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="glass rounded-3xl border border-white/10 p-5"
      data-testid={testId}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="text-base font-semibold" data-testid={`${testId}-title`}>
          {title}
        </div>
        <Badge className="glass border-white/10" data-testid={`${testId}-chip`}>
          {chip}
        </Badge>
      </div>
      <div className="mt-2 text-sm text-muted-foreground" data-testid={`${testId}-body`}>
        {body}
      </div>
    </motion.div>
  );
}
