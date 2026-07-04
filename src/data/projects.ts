export interface Project {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  duration: string;
  stack: string[];
  featured: boolean;
  gradient: string;
  problem: string;
  vibePrompt: string;
  solution: string[];
  buildLog: { day: string; task: string }[];
  learnings: string[];
  links: { label: string; url: string }[];
}

export const projects: Project[] = [
  {
    slug: "ai-landing-builder",
    title: "AI 랜딩페이지 빌더",
    description: "프롬프트 한 줄로 마케팅 랜딩페이지를 생성하는 SaaS",
    tags: ["MVP", "AI", "SaaS"],
    duration: "3일",
    stack: ["Next.js", "OpenAI", "Tailwind", "Vercel"],
    featured: true,
    gradient: "from-indigo-500/20 to-purple-500/20",
    problem:
      "스타트업 창업자들이 랜딩페이지 제작에 평균 2주를 소비하며, 디자이너 없이는 퀄리티 있는 페이지를 만들기 어려웠습니다.",
    vibePrompt:
      "스타트업 SaaS 랜딩페이지를 만들어줘. 히어로 섹션, 기능 3개, 가격표, FAQ, CTA 버튼 포함. 다크 모드, 모던하고 미니멀한 느낌.",
    solution: [
      "자연어 프롬프트 → 완성된 랜딩페이지 HTML/CSS 생성",
      "실시간 미리보기 & 원클릭 Vercel 배포",
      "템플릿 5종 + 커스텀 컬러/폰트 설정",
    ],
    buildLog: [
      { day: "Day 1", task: "프롬프트 → UI 생성 파이프라인 설계" },
      { day: "Day 2", task: "에디터 UI + 미리보기 구현" },
      { day: "Day 3", task: "배포 자동화 + 첫 사용자 테스트" },
    ],
    learnings: [
      "AI 생성 UI는 구조(섹션)를 먼저 고정하고 스타일만 변형하는 방식이 안정적",
      "프롬프트에 '느낌' 키워드(미니멀, bold, playful)를 넣으면 결과 품질이 크게 향상",
    ],
    links: [
      { label: "Live Demo", url: "#" },
      { label: "GitHub", url: "#" },
    ],
  },
  {
    slug: "automation-dashboard",
    title: "Notion 자동화 대시보드",
    description: "Notion DB를 실시간 KPI 대시보드로 변환",
    tags: ["자동화", "API", "대시보드"],
    duration: "5일",
    stack: ["Next.js", "Notion API", "Recharts", "Supabase"],
    featured: true,
    gradient: "from-cyan-500/20 to-blue-500/20",
    problem:
      "팀이 Notion에 데이터를 쌓아두지만 시각화와 실시간 모니터링이 불가능해 의사결정이 지연되었습니다.",
    vibePrompt:
      "Notion 데이터베이스를 연결해서 KPI 대시보드를 만들어줘. 매출, 사용자 수, 전환율 차트. 다크 테마, 모바일 반응형.",
    solution: [
      "Notion OAuth 연동 → DB 자동 동기화",
      "커스텀 KPI 위젯 드래그앤드롭 배치",
      "Slack 알림 연동 (임계값 초과 시)",
    ],
    buildLog: [
      { day: "Day 1-2", task: "Notion API 연동 + 데이터 파싱" },
      { day: "Day 3-4", task: "차트 컴포넌트 + 대시보드 UI" },
      { day: "Day 5", task: "Slack webhook + 배포" },
    ],
    learnings: [
      "Notion API rate limit 대응을 위해 캐싱 레이어 필수",
      "사용자별 DB 스키마가 달라 유연한 필드 매핑 UI가 핵심",
    ],
    links: [
      { label: "Live Demo", url: "#" },
      { label: "GitHub", url: "#" },
    ],
  },
  {
    slug: "chatbot-faq-widget",
    title: "챗봇 FAQ 위젯",
    description: "웹사이트에 임베드 가능한 AI FAQ 챗봇",
    tags: ["AI", "챗봇", "임베드"],
    duration: "4일",
    stack: ["Next.js", "Claude API", "Embeddings", "Vercel"],
    featured: true,
    gradient: "from-emerald-500/20 to-teal-500/20",
    problem:
      "중소 SaaS 팀이 고객 문의에 70%가 FAQ로 해결 가능함에도 1:1 CS에 시간을 소비하고 있었습니다.",
    vibePrompt:
      "웹사이트 우측 하단에 떠있는 AI 챗봇 위젯 만들어줘. FAQ 문서를 업로드하면 RAG로 답변. script 태그 한 줄로 임베드.",
    solution: [
      "FAQ 문서 업로드 → 자동 임베딩 & 인덱싱",
      "script 태그 1줄로 어떤 사이트에든 임베드",
      "관리자 패널에서 대화 로그 & 미답변 질문 확인",
    ],
    buildLog: [
      { day: "Day 1", task: "RAG 파이프라인 + 임베딩" },
      { day: "Day 2", task: "챗봇 UI 위젯" },
      { day: "Day 3", task: "임베드 SDK + 관리자 패널" },
      { day: "Day 4", task: "테스트 + 첫 클라이언트 온보딩" },
    ],
    learnings: [
      "임베드 위젯은 iframe 격리가 필수 (CSS 충돌 방지)",
      "답변에 '출처 링크'를 붙이면 사용자 신뢰도가 크게 올라감",
    ],
    links: [
      { label: "Live Demo", url: "#" },
      { label: "GitHub", url: "#" },
    ],
  },
  {
    slug: "booking-system",
    title: "예약 & 문의 시스템",
    description: "예약 폼 + 관리자 패널 풀스택 MVP",
    tags: ["MVP", "CRUD", "풀스택"],
    duration: "1주",
    stack: ["Next.js", "Supabase", "Resend", "Tailwind"],
    featured: false,
    gradient: "from-orange-500/20 to-red-500/20",
    problem:
      "소상공인이 카카오톡으로만 예약을 받아 노쇼율 30%, 일정 관리 혼란이 발생했습니다.",
    vibePrompt:
      "미용실 예약 시스템 만들어줘. 날짜/시간 선택, 서비스 종류, 고객 정보 입력. 관리자는 예약 목록 확인 + 상태 변경.",
    solution: [
      "캘린더 기반 실시간 예약 (중복 방지)",
      "예약 확인 이메일 자동 발송",
      "관리자 대시보드 (확정/취소/완료 상태 관리)",
    ],
    buildLog: [
      { day: "Day 1-2", task: "DB 스키마 + 예약 API" },
      { day: "Day 3-4", task: "예약 폼 UI + 캘린더" },
      { day: "Day 5-7", task: "관리자 패널 + 이메일 + 배포" },
    ],
    learnings: [
      "예약 시스템은 타임존 처리를 Day 1에 반드시 설계",
      "Supabase RLS로 관리자/고객 권한 분리가 깔끔",
    ],
    links: [
      { label: "Live Demo", url: "#" },
      { label: "GitHub", url: "#" },
    ],
  },
  {
    slug: "url-shortener",
    title: "URL 단축 + QR 분석",
    description: "링크 단축, QR 생성, 클릭 분석 미니 SaaS",
    tags: ["SaaS", "풀스택", "분석"],
    duration: "5일",
    stack: ["Next.js", "PostgreSQL", "Redis", "Vercel"],
    featured: false,
    gradient: "from-pink-500/20 to-rose-500/20",
    problem:
      "마케팅 팀이 여러 채널에 링크를 배포하지만 클릭 데이터를 통합 추적할 도구가 없었습니다.",
    vibePrompt:
      "URL 단축 서비스 만들어줘. 커스텀 slug, QR 코드 생성, 클릭 수/지역/디바이스 분석 대시보드.",
    solution: [
      "커스텀 slug + QR 코드 자동 생성",
      "클릭 분석 (지역, 디바이스, 리퍼러)",
      "팀 공유 & UTM 파라미터 자동 부착",
    ],
    buildLog: [
      { day: "Day 1-2", task: "단축 URL API + 리다이렉트" },
      { day: "Day 3", task: "QR 생성 + 분석 수집" },
      { day: "Day 4-5", task: "대시보드 UI + 배포" },
    ],
    learnings: [
      "리다이렉트는 Edge Function으로 처리해야 latency 최소화",
      "Redis 캐싱으로 인기 링크 조회 성능 10x 개선",
    ],
    links: [
      { label: "Live Demo", url: "#" },
      { label: "GitHub", url: "#" },
    ],
  },
  {
    slug: "vibe-portfolio",
    title: "바이브코딩 포트폴리오",
    description: "이 사이트 자체 — 메타 포트폴리오",
    tags: ["포트폴리오", "Next.js", "메타"],
    duration: "1일",
    stack: ["Next.js", "Tailwind", "TypeScript", "Vercel"],
    featured: false,
    gradient: "from-violet-500/20 to-indigo-500/20",
    problem:
      "AI 시대 개발자의 포트폴리오는 '코드량'이 아닌 '문제 해결 속도'를 보여줘야 합니다.",
    vibePrompt:
      "바이브코딩 포트폴리오 사이트 만들어줘. 다크 모드, 프로젝트 쇼케이스, 바이브코딩 프로세스 설명, 연락 폼.",
    solution: [
      "7페이지 풀 포트폴리오 (Home, About, Projects, Process, Stack, Contact)",
      "프로젝트별 Vibe Prompt 하이라이트 섹션",
      "반응형 + SEO 최적화",
    ],
    buildLog: [
      { day: "Day 1", task: "IA 설계 → Next.js 구현 → 배포" },
    ],
    learnings: [
      "포트폴리오 자체가 가장 강력한 프로젝트 쇼케이스",
      "Live Demo URL이 있으면 신뢰도가 3배 이상",
    ],
    links: [
      { label: "Live Demo", url: "#" },
      { label: "GitHub", url: "#" },
    ],
  },
];

export const stats = [
  { label: "프로젝트", value: "12+" },
  { label: "평균 MVP", value: "48h" },
  { label: "런칭", value: "3+" },
  { label: "만족도", value: "100%" },
];

export const processSteps = [
  {
    step: "01",
    title: "Vibe Define",
    description: "어떤 느낌과 경험을 원하는지 정의합니다. 1페이지 PRD와 와이어프레임을 만듭니다.",
    output: "PRD, 와이어프레임",
  },
  {
    step: "02",
    title: "AI Pair",
    description: "Cursor와 Claude와 대화하며 코드를 생성합니다. 프롬프트가 곧 스펙입니다.",
    output: "동작하는 프로토타입",
  },
  {
    step: "03",
    title: "Ship Fast",
    description: "Vercel에 즉시 배포합니다. Live URL을 만들어 피드백을 받을 준비를 합니다.",
    output: "Live URL",
  },
  {
    step: "04",
    title: "Iterate",
    description: "사용자 피드백을 프롬프트에 반영하고 v2, v3로 빠르게 개선합니다.",
    output: "v2, v3...",
  },
];

export const techStack = [
  {
    category: "AI IDE",
    tools: ["Cursor", "Windsurf"],
  },
  {
    category: "LLM",
    tools: ["Claude", "GPT-4o"],
  },
  {
    category: "Frontend",
    tools: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    category: "Backend",
    tools: ["Supabase", "Firebase", "Node.js"],
  },
  {
    category: "Deploy",
    tools: ["Vercel", "Railway"],
  },
  {
    category: "Design",
    tools: ["Figma", "v0.dev"],
  },
];

export const packages = [
  {
    name: "Spark",
    description: "아이디어 → 클릭 가능 MVP",
    duration: "3~5일",
    features: ["1페이지 PRD", "MVP 개발", "Live Demo URL", "1회 수정"],
  },
  {
    name: "Launch",
    description: "MVP + 배포 + 피드백 반영",
    duration: "1~2주",
    features: ["Spark 포함", "풀 배포", "관리자 패널", "3회 수정", "기본 SEO"],
    highlighted: true,
  },
  {
    name: "Iterate",
    description: "기능 추가 & 유지보수",
    duration: "월 단위",
    features: ["Launch 포함", "기능 추가", "버그 수정", "성능 최적화", "우선 지원"],
  },
];
