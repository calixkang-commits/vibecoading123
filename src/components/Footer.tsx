import Link from "next/link";
import { Sparkles, Github, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold">
              <Sparkles className="h-5 w-5 text-primary" />
              <span>
                바이브<span className="text-gradient">코딩</span>
              </span>
            </Link>
            <p className="mt-2 max-w-sm text-sm text-muted">
              AI와 함께 아이디어를 실행 가능한 제품으로.
            </p>
          </div>

          <div className="flex gap-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors hover:text-accent"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="mailto:hello@vibecoding.dev"
              className="text-muted transition-colors hover:text-accent"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 md:flex-row md:items-center">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} 바이브코딩. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-muted">
            <Link href="/projects" className="hover:text-accent">
              Projects
            </Link>
            <Link href="/process" className="hover:text-accent">
              Process
            </Link>
            <Link href="/contact" className="hover:text-accent">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
