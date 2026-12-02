import { getAllPosts } from "@/lib/posts";
import { topics } from "@/lib/topics";

// AI 검색·답변 도구가 사이트를 빠르게 파악하도록 돕는 llms.txt (https://llmstxt.org 형식).
// rss.xml처럼 빌드 때 정적으로 만들어지고, 글이 게시되어 재배포되면 자동으로 갱신된다.
export const dynamic = "force-static";

const SITE_URL = "https://saintjw.dev";

export function GET() {
  const posts = getAllPosts()
    .filter((p) => !p.draft)
    .sort((a, b) => b.date.localeCompare(a.date));

  const sections = topics
    .map((topic) => {
      const items = posts
        .filter((p) => p.topic === topic.slug)
        .map((p) => `- [${p.title}](${SITE_URL}/posts/${p.slug}): ${p.description}`);
      if (items.length === 0) return "";
      return [`## ${topic.name}`, "", topic.metaDescription, "", ...items].join("\n");
    })
    .filter(Boolean)
    .join("\n\n");

  const body = `# 은결의 Serendipity

> 호기심 많은 개인 개발자 은결이 꾸리는 한국어 개발 탐구노트(saintjw.dev). 어려운 IT 개념은 쉬운 말로 풀고, AI 도구로 실제 일을 해 본 경험과 이 사이트를 만들며 배운 것을 기록합니다.

- 글은 공식 문서와 발표 자료를 먼저 확인하고 씁니다. 내용이 바뀌면 고치고 고친 날짜를 남깁니다.
- 작성자 소개: ${SITE_URL}/about
- 전체 글 목록: ${SITE_URL}/posts
- RSS: ${SITE_URL}/rss.xml

${sections}

## 그 밖의 것

- [게임](${SITE_URL}/games): 설치 없이 브라우저에서 하는 작은 웹 게임 모음(스도쿠, 초성 퀴즈 등)
- [프로젝트](${SITE_URL}/projects): 이 사이트를 비롯해 직접 만든 것들
- [이야기방](${SITE_URL}/qna): 로그인 없이 질문을 남기면 답을 다는 Q&A
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
