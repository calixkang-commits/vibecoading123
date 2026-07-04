"use client";

import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { packages } from "@/data/projects";
import { cn } from "@/lib/utils";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    project: "",
    budget: "",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <SectionHeader
        label="Contact"
        title="협업 문의"
        description="아이디어가 있으신가요? 프로젝트에 대해 알려주시면 24시간 내 답변드립니다."
      />

      {/* Packages */}
      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {packages.map((pkg) => (
          <div
            key={pkg.name}
            className={cn(
              "glass rounded-2xl p-8",
              pkg.highlighted &&
                "border-primary/30 ring-1 ring-primary/20"
            )}
          >
            {pkg.highlighted && (
              <span className="mb-4 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                Popular
              </span>
            )}
            <h3 className="font-display text-2xl font-bold">{pkg.name}</h3>
            <p className="mt-2 text-sm text-muted">{pkg.description}</p>
            <p className="mt-4 font-display text-lg font-bold text-accent">
              {pkg.duration}
            </p>
            <ul className="mt-6 space-y-2">
              {pkg.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-2 text-sm text-muted"
                >
                  <CheckCircle className="h-4 w-4 shrink-0 text-primary" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Form */}
      <div className="mt-16">
        {submitted ? (
          <div className="glass mx-auto max-w-lg rounded-2xl p-12 text-center">
            <CheckCircle className="mx-auto h-12 w-12 text-accent" />
            <h3 className="mt-4 font-display text-2xl font-bold">
              문의가 접수되었습니다!
            </h3>
            <p className="mt-2 text-muted">
              24시간 내 이메일로 답변드리겠습니다.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="glass mx-auto max-w-lg rounded-2xl p-8"
          >
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium"
                >
                  이름
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  placeholder="홍길동"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium"
                >
                  이메일
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  placeholder="hello@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="project"
                  className="mb-2 block text-sm font-medium"
                >
                  프로젝트 설명
                </label>
                <textarea
                  id="project"
                  required
                  rows={4}
                  value={form.project}
                  onChange={(e) =>
                    setForm({ ...form, project: e.target.value })
                  }
                  className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  placeholder="만들고 싶은 서비스나 해결하려는 문제를 설명해주세요."
                />
              </div>

              <div>
                <label
                  htmlFor="budget"
                  className="mb-2 block text-sm font-medium"
                >
                  예산 / 기한 (선택)
                </label>
                <input
                  id="budget"
                  type="text"
                  value={form.budget}
                  onChange={(e) =>
                    setForm({ ...form, budget: e.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  placeholder="예: 200만원 / 2주 내"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3 text-sm font-medium transition-all hover:bg-primary/80 hover:shadow-lg hover:shadow-primary/25"
              >
                <Send className="h-4 w-4" />
                문의 보내기
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
