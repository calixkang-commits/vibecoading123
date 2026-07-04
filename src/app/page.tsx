import Link from "next/link";
import { ArrowRight, Sparkles, Zap, Rocket, RefreshCw } from "lucide-react";
import { Button } from "@/components/Button";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { projects, stats, processSteps, techStack } from "@/data/projects";

const processIcons = [Sparkles, Zap, Rocket, RefreshCw];

export default function HomePage() {
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />

        <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="animate-fade-in">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary">
              <Sparkles className="h-4 w-4" />
              AI 시대의 새로운 개발 방식
            </p>

            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
              아이디어를{" "}
              <span className="text-gradient">실행 가능한 제품</span>
              으로
            </h1>

            <p className="mt-6 max-w-xl text-lg text-muted md:text-xl">
              바이브코딩 — AI와 대화하며 의도를 코드로. 평균 48시간 안에
              클릭 가능한 MVP를 만듭니다.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/projects">프로젝트 보기</Button>
              <Button href="/contact" variant="secondary">
                협업 문의
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className="glass animate-slide-up rounded-2xl p-6 text-center"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <p className="font-display text-3xl font-bold text-gradient md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeader
          label="Projects"
          title="Featured Work"
          description="바이브코딩으로 만든 프로젝트들. 각각 Live Demo와 Vibe Prompt를 확인하세요."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
          >
            모든 프로젝트 보기
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* What is Vibe Coding */}
      <section className="border-y border-border bg-surface/50">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <SectionHeader
            label="About"
            title="바이브코딩이란?"
            description="코드를 한 줄 한 줄 쓰는 대신, AI에게 '어떤 느낌'을 원하는지 설명하고 함께 만드는 개발 방식입니다."
            align="center"
            className="mx-auto"
          />

          <div className="mx-auto mt-12 max-w-3xl">
            <div className="glass rounded-2xl p-8">
              <div className="space-y-4 font-mono text-sm">
                <div className="flex gap-3">
                  <span className="text-accent">you</span>
                  <span className="text-muted">&gt;</span>
                  <span className="text-white/80">
                    SaaS 랜딩페이지 만들어줘. 다크모드, 미니멀, 히어로+기능+가격표
                  </span>
                </div>
                <div className="flex gap-3">
                  <span className="text-primary">ai</span>
                  <span className="text-muted">&gt;</span>
                  <span className="text-white/60">
                    ✓ Next.js + Tailwind로 4섹션 랜딩페이지 생성 완료
                  </span>
                </div>
                <div className="flex gap-3">
                  <span className="text-accent">you</span>
                  <span className="text-muted">&gt;</span>
                  <span className="text-white/80">
                    CTA 버튼을 좀 더 bold하게, 그라데이션 추가해줘
                  </span>
                </div>
                <div className="flex gap-3">
                  <span className="text-primary">ai</span>
                  <span className="text-muted">&gt;</span>
                  <span className="text-white/60">
                    ✓ 버튼 스타일 업데이트 + hover 애니메이션 적용
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Preview */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeader
          label="Process"
          title="4단계 프로세스"
          description="아이디어에서 Live URL까지, 바이브코딩의 워크플로."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => {
            const Icon = processIcons[i];
            return (
              <div
                key={step.step}
                className="glass group rounded-2xl p-6 transition-all hover:border-primary/30"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-display text-2xl font-bold text-primary/30">
                    {step.step}
                  </span>
                  <Icon className="h-5 w-5 text-accent transition-transform group-hover:scale-110" />
                </div>
                <h3 className="font-display text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.description}</p>
                <p className="mt-4 text-xs font-medium text-accent">
                  → {step.output}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Button href="/process" variant="secondary">
            프로세스 자세히 보기
          </Button>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="border-t border-border bg-surface/50">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <SectionHeader
            label="Stack"
            title="사용 도구"
            description="AI IDE부터 배포까지, 바이브코딩에 사용하는 툴체인."
            align="center"
            className="mx-auto"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {techStack.map((group) => (
              <div key={group.category} className="glass rounded-2xl p-6">
                <h3 className="text-sm font-medium uppercase tracking-widest text-accent">
                  {group.category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg bg-background px-3 py-1.5 text-sm text-white/80"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/20 to-accent/10 p-12 text-center md:p-16">
          <div className="absolute inset-0 grid-bg opacity-50" />
          <div className="relative">
            <h2 className="font-display text-3xl font-bold md:text-4xl">
              다음 프로젝트, 함께 만들어요
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-muted">
              아이디어가 있으신가요? 15분 미팅으로 가능성을 확인해보세요.
            </p>
            <div className="mt-8">
              <Button href="/contact">협업 문의하기</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
