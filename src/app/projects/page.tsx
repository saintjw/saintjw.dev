import Link from "next/link";
import { projects } from "@/lib/projects";
import { pageMetadata } from "@/lib/metadata";
import { DiaryPage } from "@/components/Diary";

export const metadata = pageMetadata(
  "프로젝트",
  "직접 만든 프로젝트를 모아 둔 곳이에요. 지금 보고 계신 saintjw.dev도 Next.js, TypeScript, Tailwind CSS로 직접 만들었어요.",
  "/projects",
);

export default function ProjectsPage() {
  return (
    <DiaryPage
      color="blue"
      title="프로젝트"
      intro={
        <p>
          직접 만들어 본 것들을 모아 둡니다. 만드는 동안 부딪힌 문제와 푼 방법은 탐구노트의 만들기 기록에
          따로 적어 두었어요.
        </p>
      }
    >
      <ul className="ruled mt-8 border-t border-dashed border-rule">
        {projects.map((project) => {
          const internal = project.url.startsWith("/");
          return (
            <li key={project.title} className="py-6">
              <h2 className="text-lg font-bold leading-snug text-foreground">
                {internal ? (
                  <Link href={project.url} className="marker-link">
                    {project.title}
                  </Link>
                ) : (
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="marker-link">
                    {project.title} <span className="text-sm font-normal text-muted">↗</span>
                  </a>
                )}
              </h2>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{project.description}</p>
              <ul className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted">
                {project.tags.map((tag) => (
                  <li key={tag}>#{tag}</li>
                ))}
              </ul>
              {project.posts && project.posts.length > 0 && (
                <ul className="mt-3 space-y-1 text-[14px]">
                  {project.posts.map((post) => (
                    <li key={post.slug}>
                      <span className="text-muted">만든 기록 · </span>
                      <Link href={`/posts/${post.slug}`} className="marker-link text-foreground">
                        {post.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </DiaryPage>
  );
}
