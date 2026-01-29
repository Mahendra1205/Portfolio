import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
    const [location] = useLocation();

    return (
        <header className="relative mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 md:px-8 sticky top-0 z-50 transition-colors">
            <Link href="/">
                <div className="flex items-center gap-3 cursor-pointer" data-testid="brand">
                    <div
                        className="h-9 w-9 rounded-xl glass glow-ring grid place-items-center"
                        data-testid="img-logo"
                    >
                        <Sparkles className="h-4 w-4 text-neon-cyan" strokeWidth={2.2} />
                    </div>
                    <div className="leading-tight">
                        <div className="text-sm font-semibold tracking-wide" data-testid="text-brand-name">
                            Mahendra K
                        </div>
                        <div
                            className="text-xs text-muted-foreground font-mono"
                            data-testid="text-brand-tag"
                        >
                            AI/ML Engineer
                        </div>
                    </div>
                </div>
            </Link>

            <nav className="hidden items-center gap-1 md:flex" data-testid="nav-primary">
                <NavLink href="/about" label="About" active={location === "/about"} />
                <NavLink href="/experience" label="Experience" active={location === "/experience"} />
                <NavLink href="/skills" label="Skills" active={location === "/skills"} />
                <NavLink href="/education" label="Education" active={location === "/education"} />
                <NavLink href="/contact" label="Contact" active={location === "/contact"} />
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
    );
}

function NavLink({ href, label, active }: { href: string; label: string; active: boolean }) {
    return (
        <Button
            asChild
            variant="ghost"
            className={cn(
                "text-foreground/80 hover:text-foreground hover:bg-white/10",
                active && "bg-white/10 text-foreground"
            )}
            data-testid={`link-nav-${label.toLowerCase()}`}
        >
            <Link href={href}>{label}</Link>
        </Button>
    );
}
