import Link from "next/link";
import { getAllSermons } from "@/lib/sermons";

export default function Home() {
  const sermons = getAllSermons();

  return (
    <div>
      <section className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight">설교 아카이브</h1>
        <p className="mt-2 text-muted">
          은혜로운 말씀을 다시 읽어보세요. 총 {sermons.length}편의 설교가 있습니다.
        </p>
      </section>

      {sermons.length === 0 ? (
        <div className="rounded-lg border border-border bg-card px-6 py-16 text-center">
          <p className="text-muted">아직 등록된 설교가 없습니다.</p>
          <Link
            href="/admin"
            className="mt-4 inline-block text-sm font-medium text-accent hover:text-accent-light"
          >
            첫 설교 등록하기 &rarr;
          </Link>
        </div>
      ) : (
        <ul className="space-y-4">
          {sermons.map((sermon) => (
            <li key={sermon.id}>
              <Link
                href={`/sermons/${sermon.id}`}
                className="block rounded-lg border border-border bg-card px-6 py-5 transition-shadow hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">
                      {sermon.title}
                    </h2>
                    <p className="mt-1 text-sm text-accent">{sermon.scripture}</p>
                  </div>
                  <time className="shrink-0 text-sm text-muted">
                    {formatDate(sermon.date)}
                  </time>
                </div>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">
                  {sermon.content.slice(0, 150)}...
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`;
}
