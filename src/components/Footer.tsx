import Link from "next/link";
import VisitorCounter from "@/components/VisitorCounter";

const links = [
  { href: "/about", label: "소개" },
  { href: "/projects", label: "프로젝트" },
  { href: "/qna", label: "이야기방(Q&A)" },
  { href: "/privacy", label: "개인정보처리방침" },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border/70 bg-background/90 py-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-col gap-1">
          <p>
            <span className="font-display text-base text-foreground">은결의 Serendipity</span> · ©{" "}
            {new Date().getFullYear()}
          </p>
          <VisitorCounter />
        </div>
        <nav aria-label="보조 메뉴">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="marker-link transition-colors hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href="https://saintjw.tistory.com"
                target="_blank"
                rel="noopener noreferrer"
                className="marker-link transition-colors hover:text-foreground"
              >
                티스토리 블로그 ↗
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
