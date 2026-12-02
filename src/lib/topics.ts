// 사이트 안에서 직접 쓰는 글의 주제. 글 파일의 frontmatter `topic`에 slug를 적습니다.
export const topics = [
  {
    slug: "build-log",
    name: "만들기 기록",
    tab: "yellow",
    description: "이 사이트와 게임, 도구를 만들며 부딪힌 문제와 풀어낸 과정.",
    metaDescription:
      "Next.js 개인 사이트와 웹 게임, 작은 도구를 직접 만들며 부딪힌 문제와 풀어낸 과정을 적은 기록. 코드보다 왜 그렇게 정했는지를 중심으로 남깁니다.",
  },
  {
    slug: "ai-work",
    name: "AI와 일하기",
    tab: "leaf",
    description: "AI 도구로 실제 일을 덜어낸 경험. 무엇이 됐고 무엇이 안 됐는지.",
    metaDescription:
      "ChatGPT·Claude 같은 AI 도구로 실제 일을 덜어 본 경험을 정리합니다. 요청을 쓰는 법, 결과를 확인하는 법, 해 보니 안 됐던 것까지 함께 적어요.",
  },
  {
    slug: "tech-explained",
    name: "쉽게 읽는 IT",
    tab: "blue",
    description: "화제가 된 기술과 개념을 개발자가 아니어도 읽히게 풀어 씁니다.",
    metaDescription:
      "HTTP/3, 패스키, DNS, CDN처럼 화제가 된 기술과 개념을 개발자가 아니어도 끝까지 읽히게 비유와 그림으로 풀어 씁니다. 공식 문서를 먼저 확인하고 써요.",
  },
] as const;

export type Topic = (typeof topics)[number];
export type TopicSlug = Topic["slug"];

export function getTopic(slug: string): Topic | undefined {
  return topics.find((t) => t.slug === slug);
}
