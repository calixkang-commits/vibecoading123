import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";

export const metadata: Metadata = {
  title: "404 | 바이브코딩",
};

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <p className="font-display text-8xl font-bold text-primary/20">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold">
        페이지를 찾을 수 없습니다
      </h1>
      <p className="mt-2 text-muted">
        요청하신 페이지가 존재하지 않거나 이동되었습니다.
      </p>
      <div className="mt-8 flex gap-4">
        <Button href="/">홈으로</Button>
        <Link
          href="/projects"
          className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm transition-colors hover:border-primary/30"
        >
          Projects
        </Link>
      </div>
    </div>
  );
}
