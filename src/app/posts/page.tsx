import { getAllPosts } from "@/lib/posts";
import { pageMetadata } from "@/lib/metadata";
import { PostList, PostsSheet, topicCounts } from "@/components/PostList";

export const metadata = pageMetadata(
  "탐구노트",
  "은결의 탐구노트 전체 글 목록. 사이트와 게임을 만들며 배운 것, AI 도구와 일하는 법, 개발자가 아니어도 읽히게 풀어 쓴 IT 이야기를 주제별로 모았어요.",
  "/posts",
);

export default function PostsPage() {
  const posts = getAllPosts();
  return (
    <PostsSheet
      counts={topicCounts(posts)}
      title="탐구노트"
      intro="이 사이트에서 직접 쓰는 글이에요. 만들며 배운 것, AI와 일하는 법, 쉽게 풀어 쓴 IT 이야기를 날짜별로 끼워 둡니다."
    >
      <PostList posts={posts} />
    </PostsSheet>
  );
}
