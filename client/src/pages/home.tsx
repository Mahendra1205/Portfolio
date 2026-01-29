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




      <main className="relative mx-auto w-full max-w-4xl px-5 pb-18 pt-8 md:px-8 md:pb-24 md:pt-14 text-center">
        <div className="flex flex-col items-center justify-center gap-10">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-7 flex flex-col items-center"
          >
            <motion.div variants={item} className="flex flex-wrap items-center gap-2">
              <Badge
                className="glass border-white/15 text-foreground"
                data-testid="badge-status"
              >
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-neon-lime" />
                Open to Work
              </Badge>
              <Badge
                variant="secondary"
                className="glass border-white/10 text-foreground"
                data-testid="badge-role"
              >
                AI/ML Engineer \u00b7 Data Scientist
              </Badge>
            </motion.div>

            <motion.h1
              variants={item}
              className="text-balance text-4xl font-semibold tracking-tight md:text-6xl"
              data-testid="text-hero-title"
            >
              Aspiring
              <span className="gradient-text neon-text"> AI/ML</span>
              <span className="gradient-text neon-text"> Engineer</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg mx-auto"
              data-testid="text-hero-subtitle"
            >
              I am an aspiring AI/ML Engineer open to work. Passionate about building intelligent systems and solving real-world problems.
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


          </motion.div>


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
