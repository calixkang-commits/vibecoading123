import { Metadata } from "next";
import { Sparkles, Ship, RefreshCw } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/Button";

export const metadata: Metadata = {
  title: "About | 바이브코딩",
  description: "바이브코딩의 철학과 가치관. AI 시대의 새로운 개발 방식.",
};

const values = [
  {
    icon: Ship,
    title: "Ship Fast",
    description:
      "완벽을 기다리지 않습니다. 동작하는 MVP를 빠르게 출시하고, 시장의 반응으로 방향을 잡습니다.",
  },
  {
    icon: Sparkles,
    title: "Iterate with AI",
    description:
      "프롬프트가 곧 스펙입니다. AI와 대화하며 아이디어를 코드로 변환하고, 피드백을 즉시 반영합니다.",
  },
  {
    icon: RefreshCw,
    title: "Own the Outcome",
    description:
      "코드 라인 수가 아닌 결과물에 책임집니다. Live URL, 사용자 피드백, 비즈니스 임팩트가 기준입니다.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <SectionHeader
        label="About"
        title="바이브코딩"
        description="AI 시대, 개발의 본질은 '코드를 쓰는 것'에서 '문제를 정의하고 결과물을 만드는 것'으로 바뀌고 있습니다."
      />

      <div className="mt-16 grid gap-12 lg:grid-cols-2">
        <div>
          <h3 className="font-display text-2xl font-bold">스토리</h3>
          <div className="mt-4 space-y-4 text-muted leading-relaxed">
            <p>
              전통적인 개발 방식은 아이디어에서 제품까지 months가 걸렸습니다.
              기획 → 디자인 → 개발 → QA → 배포. 각 단계마다 전문가가 필요했고,
              스타트업이나 1인 창업자에게는 너무 높은 진입장벽이었습니다.
            </p>
            <p>
              AI 코딩 도구의 등장으로 이 방정식이 바뀌었습니다. Cursor, Claude,
              GPT — 이 도구들과 &lsquo;대화&rsquo;하며 개발하는 방식, 그것이
              바이브코딩입니다.
            </p>
            <p>
              저는 이 방식으로 12개 이상의 프로젝트를 평균 48시간 안에
              프로토타입으로 만들었고, 3개를 실제 서비스로 런칭했습니다.
              코드량이 아닌 <strong className="text-white">속도와 결과</strong>
              로 증명합니다.
            </p>
          </div>
        </div>

        <div className="glass rounded-2xl p-8">
          <h3 className="font-display text-2xl font-bold">핵심 수치</h3>
          <dl className="mt-6 space-y-6">
            {[
              { label: "완료 프로젝트", value: "12+" },
              { label: "평균 MVP 제작", value: "48시간" },
              { label: "서비스 런칭", value: "3+" },
              { label: "클라이언트 만족도", value: "100%" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between border-b border-border pb-4 last:border-0"
              >
                <dt className="text-muted">{item.label}</dt>
                <dd className="font-display text-2xl font-bold text-gradient">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-24">
        <SectionHeader
          label="Values"
          title="가치관"
          description="바이브코딩이 추구하는 3가지 원칙."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {values.map((value) => (
            <div key={value.title} className="glass rounded-2xl p-8">
              <value.icon className="h-8 w-8 text-accent" />
              <h3 className="mt-4 font-display text-xl font-bold">
                {value.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-24 text-center">
        <Button href="/contact">함께 일해보기</Button>
      </div>
    </div>
  );
}
