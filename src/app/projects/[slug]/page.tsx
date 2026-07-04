import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, ExternalLink } from "lucide-react";
import { projects } from "@/data/projects";
import { VibePrompt } from "@/components/VibePrompt";
import { Button } from "@/components/Button";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Not Found" };

  return {
    title: `${project.title} | 바이브코딩`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <article className="mx-auto max-w-4xl px-6 py-16">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft className="h-4 w-4" />
        All Projects
      </Link>

      <header className="mt-8">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="mt-4 font-display text-4xl font-bold md:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 text-lg text-muted">{project.description}</p>

        <div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-muted">
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {project.duration}
          </span>
          <span>{project.stack.join(" · ")}</span>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.links.map((link) => (
            <Button
              key={link.label}
              href={link.url}
              variant={link.label === "Live Demo" ? "primary" : "secondary"}
              external
            >
              {link.label}
              <ExternalLink className="h-3.5 w-3.5" />
            </Button>
          ))}
        </div>
      </header>

      <div className="mt-16 space-y-16">
        <section>
          <h2 className="font-display text-2xl font-bold">Problem</h2>
          <p className="mt-4 leading-relaxed text-muted">{project.problem}</p>
        </section>

        <section>
          <VibePrompt prompt={project.vibePrompt} />
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold">Solution</h2>
          <ul className="mt-4 space-y-3">
            {project.solution.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-muted"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold">Build Log</h2>
          <div className="mt-6 space-y-4">
            {project.buildLog.map((log) => (
              <div
                key={log.day}
                className="glass flex items-start gap-4 rounded-xl p-4"
              >
                <span className="shrink-0 rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  {log.day}
                </span>
                <span className="text-muted">{log.task}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold">Learnings</h2>
          <ul className="mt-4 space-y-3">
            {project.learnings.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-muted"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-16 border-t border-border pt-16 text-center">
        <p className="text-muted">비슷한 프로젝트를 만들고 싶으신가요?</p>
        <div className="mt-4">
          <Button href="/contact">협업 문의하기</Button>
        </div>
      </div>
    </article>
  );
}
