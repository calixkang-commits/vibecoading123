import { Metadata } from "next";
import { SectionHeader } from "@/components/SectionHeader";
import { VibePrompt } from "@/components/VibePrompt";
import { Button } from "@/components/Button";
import { processSteps } from "@/data/projects";

export const metadata: Metadata = {
  title: "Process | 바이브코딩",
  description: "바이브코딩 4단계 프로세스. Vibe Define → AI Pair → Ship Fast → Iterate.",
};

export default function ProcessPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <SectionHeader
        label="Process"
        title="바이브코딩 프로세스"
        description="아이디어에서 Live URL까지. 4단계로 빠르게 실행합니다."
      />

      <div className="relative mt-16">
        <div className="absolute left-8 top-0 hidden h-full w-px bg-gradient-to-b from-primary via-accent to-primary/20 md:block" />

        <div className="space-y-12">
          {processSteps.map((step, i) => (
            <div key={step.step} className="relative md:pl-20">
              <div className="absolute left-0 hidden h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 font-display text-xl font-bold text-primary md:flex">
                {step.step}
              </div>

              <div className="glass rounded-2xl p-8">
                <div className="flex items-center gap-3 md:hidden">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-sm font-bold text-primary">
                    {step.step}
                  </span>
                  <h3 className="font-display text-xl font-bold">
                    {step.title}
                  </h3>
                </div>

                <h3 className="hidden font-display text-2xl font-bold md:block">
                  {step.title}
                </h3>

                <p className="mt-3 leading-relaxed text-muted">
                  {step.description}
                </p>

                <div className="mt-4 inline-flex rounded-lg bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
                  산출물: {step.output}
                </div>

                {i === 1 && (
                  <div className="mt-6">
                    <VibePrompt prompt="SaaS 랜딩페이지 만들어줘. 다크모드, 미니멀, 히어로+기능+가격표+FAQ. CTA는 그라데이션 버튼." />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16 glass rounded-2xl p-8 text-center">
        <h3 className="font-display text-2xl font-bold">
          평균 48시간, Live URL까지
        </h3>
        <p className="mx-auto mt-3 max-w-lg text-muted">
          Spark 패키지 기준 3~5일. Launch 패키지는 1~2주 내 MVP + 배포 +
          피드백 반영까지.
        </p>
        <div className="mt-6">
          <Button href="/contact">프로젝트 시작하기</Button>
        </div>
      </div>
    </div>
  );
}
