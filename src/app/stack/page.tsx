import { Metadata } from "next";
import { SectionHeader } from "@/components/SectionHeader";
import { techStack } from "@/data/projects";

export const metadata: Metadata = {
  title: "Stack | 바이브코딩",
  description: "바이브코딩에 사용하는 AI IDE, LLM, 프레임워크, 배포 도구.",
};

const stackDescriptions: Record<string, string> = {
  "AI IDE": "AI와 페어 프로그래밍하는 통합 개발 환경",
  LLM: "코드 생성, 리뷰, 디버깅에 사용하는 AI 모델",
  Frontend: "사용자-facing UI를 빠르게 구축하는 프레임워크",
  Backend: "API, DB, 인증을 처리하는 백엔드 서비스",
  Deploy: "원클릭 배포 & 글로벌 CDN",
  Design: "UI 프로토타입 & AI 디자인 도구",
};

export default function StackPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <SectionHeader
        label="Stack"
        title="Tech Stack"
        description="바이브코딩 워크플로에 사용하는 도구들. AI-first 접근으로 최적의 툴체인을 구성합니다."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {techStack.map((group) => (
          <div
            key={group.category}
            className="glass group rounded-2xl p-8 transition-all hover:border-primary/30"
          >
            <h3 className="text-sm font-medium uppercase tracking-widest text-accent">
              {group.category}
            </h3>
            <p className="mt-2 text-sm text-muted">
              {stackDescriptions[group.category]}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {group.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-medium transition-colors group-hover:border-primary/20"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 glass rounded-2xl p-8">
        <h3 className="font-display text-xl font-bold">
          왜 이 스택인가?
        </h3>
        <div className="mt-4 space-y-3 text-muted leading-relaxed">
          <p>
            바이브코딩의 핵심은 <strong className="text-white">속도</strong>
            입니다. Cursor + Claude 조합으로 코드 생성 속도를 10x 높이고,
            Next.js + Vercel로 0→Live URL까지의 시간을 최소화합니다.
          </p>
          <p>
            Supabase/Firebase 같은 BaaS를 활용해 백엔드 인프라 구축 시간을
            제거하고, v0.dev로 UI 프로토타입을 즉시 생성합니다.
          </p>
        </div>
      </div>
    </div>
  );
}
