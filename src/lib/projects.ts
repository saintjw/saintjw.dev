export type Project = {
  title: string;
  description: string;
  /** 프로젝트를 직접 볼 수 있는 곳. "/"로 시작하면 사이트 안 페이지. */
  url: string;
  tags: string[];
  /** 만드는 과정을 적은 탐구노트 글(slug). */
  posts?: { slug: string; title: string }[];
};

export const projects: Project[] = [
  {
    title: "saintjw.dev",
    description:
      "지금 보고 계신 이 사이트예요. 모눈종이 위에 속지를 끼운 다이어리처럼 꾸몄고, 탐구노트 글과 작은 게임, 이야기방을 한곳에 모았어요. 글은 마크다운 파일로 쓰고, GitHub에 올리면 Vercel이 몇 분 안에 사이트를 새로 만들어요.",
    url: "https://github.com/saintjw/saintjw.dev",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    posts: [
      { slug: "markdown-posts-section-design", title: "사이트에 마크다운 글 섹션을 만든 과정과 안전장치" },
      { slug: "planner-style-motion-with-css", title: "다이어리 같은 움직임을 CSS로 넣으며 지킨 것들" },
      { slug: "canonical-url-and-structured-data-for-seo", title: "사이트에 대표 주소와 구조화 데이터를 붙인 과정" },
      { slug: "related-posts-and-honest-sitemap-lastmod", title: "관련 글 목록을 붙이고 사이트맵 수정일을 바로잡은 기록" },
    ],
  },
  {
    title: "이야기방(Q&A)",
    description:
      "로그인 없이 질문을 남기면 제가 답을 다는 게시판이에요. 스팸은 Cloudflare Turnstile과 작성 횟수 제한으로 막고, IP 주소는 저장하지 않아요. 비공개 질문은 질문할 때 받은 확인 링크로만 볼 수 있어요.",
    url: "/qna",
    tags: ["Upstash Redis", "Server Actions", "Turnstile"],
    posts: [{ slug: "qna-board-without-login", title: "로그인 없는 질문 게시판, 스팸과 개인정보를 함께 막기" }],
  },
  {
    title: "브라우저 미니게임 7종",
    description:
      "틱택토, 반응속도 테스트, 두더지 잡기, 스카이 파이터, 오늘의 스도쿠, 짝 맞추기, 초성 퀴즈. 설치 없이 브라우저에서 바로 해요. 스도쿠는 날짜로 퍼즐을 정해 그날 들어온 사람 모두가 같은 문제를 풀고, 기록은 각자의 브라우저에만 남아요.",
    url: "/games",
    tags: ["React", "Canvas", "localStorage"],
  },
  {
    title: "티스토리 글 주제별 색인",
    description:
      "따로 쓰는 티스토리 블로그의 글 600여 편을 API 없이 공개 RSS와 카테고리 페이지만으로 모아 주제별로 정리한 도구예요. 한 시간마다 새 글을 다시 읽어 와요.",
    url: "https://saintjw.tistory.com",
    tags: ["RSS", "ISR"],
    posts: [{ slug: "tistory-posts-by-category", title: "API 없이 티스토리 글 600편을 카테고리별로 모은 방법" }],
  },
  {
    title: "방문자 카운터",
    description:
      "사이트 맨 아래에 있는 오늘·어제·누적 방문자 수예요. 같은 사람은 하루에 한 번만 세고 검색 로봇은 빼요. IP 주소는 날짜를 섞은 해시로만 이틀 동안 중복 확인에 쓰고 지워요.",
    url: "/",
    tags: ["Route Handler", "Upstash Redis"],
  },
];
