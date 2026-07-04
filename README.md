# 바이브코딩 포트폴리오

AI와 함께 아이디어를 실행 가능한 제품으로 만드는 바이브코딩 포트폴리오 사이트입니다.

## 시작하기

```bash
cd vibe-coding-portfolio
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 페이지 구조

| 경로 | 설명 |
|------|------|
| `/` | 홈 — Hero, Featured Projects, Process, Stack |
| `/about` | About — 철학 & 가치관 |
| `/projects` | 프로젝트 목록 |
| `/projects/[slug]` | 프로젝트 상세 (Vibe Prompt, Build Log) |
| `/process` | 바이브코딩 4단계 프로세스 |
| `/stack` | 사용 도구 & AI 스택 |
| `/contact` | 협업 문의 & 패키지 |

## 커스터마이징

- **프로젝트 추가**: `src/data/projects.ts`에 Project 객체 추가
- **연락처**: `src/components/Footer.tsx`의 이메일/GitHub 링크 수정
- **색상/테마**: `tailwind.config.ts`의 colors 수정
- **메타데이터**: `src/app/layout.tsx`의 metadata 수정

## 배포

```bash
npm run build
```

Vercel에 연결하면 자동 배포됩니다.

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Lucide React Icons
