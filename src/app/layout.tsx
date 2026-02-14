import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "정목사 설교 아카이브",
  description: "정목사의 설교를 모아놓은 아카이브입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        <header className="border-b border-border bg-card">
          <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-5">
            <Link href="/" className="text-xl font-bold tracking-tight text-foreground">
              정목사 설교 아카이브
            </Link>
            <nav className="flex gap-4 text-sm">
              <Link
                href="/"
                className="text-muted transition-colors hover:text-foreground"
              >
                설교 목록
              </Link>
              <Link
                href="/admin"
                className="text-muted transition-colors hover:text-foreground"
              >
                설교 등록
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-3xl px-6 py-10">{children}</main>
        <footer className="border-t border-border py-8 text-center text-sm text-muted">
          &copy; {new Date().getFullYear()} 정목사 설교 아카이브
        </footer>
      </body>
    </html>
  );
}
