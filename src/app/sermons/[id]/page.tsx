import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllSermons, getSermonById } from "@/lib/sermons";
import DeleteButton from "./delete-button";

interface Props {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return getAllSermons().map((sermon) => ({ id: sermon.id }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const sermon = getSermonById(id);
  if (!sermon) return { title: "설교를 찾을 수 없습니다" };
  return {
    title: `${sermon.title} - 정목사 설교 아카이브`,
    description: sermon.content.slice(0, 160),
  };
}

export default async function SermonPage({ params }: Props) {
  const { id } = await params;
  const sermon = getSermonById(id);
  if (!sermon) notFound();

  return (
    <article>
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-foreground"
      >
        &larr; 목록으로 돌아가기
      </Link>

      <header className="mb-8 border-b border-border pb-8">
        <h1 className="text-3xl font-bold leading-tight tracking-tight">
          {sermon.title}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-muted">
          <time>{formatDate(sermon.date)}</time>
          <span className="text-border">|</span>
          <span className="text-accent">{sermon.scripture}</span>
          <span className="text-border">|</span>
          <DeleteButton sermonId={sermon.id} />
        </div>
      </header>

      <div className="prose-sermon">
        {sermon.content.split("\n\n").map((paragraph, i) => (
          <p
            key={i}
            className="mb-5 text-base leading-8 text-foreground/90"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </article>
  );
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`;
}
