"use client";

import { useActionState } from "react";
import { createSermonAction } from "./actions";

export default function AdminPage() {
  const [state, formAction, isPending] = useActionState(createSermonAction, null);

  return (
    <div>
      <h1 className="mb-2 text-3xl font-bold tracking-tight">설교 등록</h1>
      <p className="mb-8 text-muted">새로운 설교를 작성하여 아카이브에 추가합니다.</p>

      <form action={formAction} className="space-y-6">
        <div>
          <label htmlFor="title" className="mb-1.5 block text-sm font-medium">
            설교 제목
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            placeholder="예: 믿음의 본질"
            className="w-full rounded-lg border border-border bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="date" className="mb-1.5 block text-sm font-medium">
              날짜
            </label>
            <input
              id="date"
              name="date"
              type="date"
              required
              className="w-full rounded-lg border border-border bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
            />
          </div>
          <div>
            <label htmlFor="scripture" className="mb-1.5 block text-sm font-medium">
              성경 구절
            </label>
            <input
              id="scripture"
              name="scripture"
              type="text"
              required
              placeholder="예: 요한복음 3:16"
              className="w-full rounded-lg border border-border bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
            />
          </div>
        </div>

        <div>
          <label htmlFor="content" className="mb-1.5 block text-sm font-medium">
            설교 본문
          </label>
          <textarea
            id="content"
            name="content"
            required
            rows={15}
            placeholder="설교 내용을 입력하세요. 문단을 나누려면 빈 줄을 추가하세요."
            className="w-full rounded-lg border border-border bg-card px-4 py-3 text-sm leading-relaxed outline-none transition-colors focus:border-accent"
          />
        </div>

        {state?.error && (
          <p className="text-sm text-red-600">{state.error}</p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-80 disabled:opacity-50"
        >
          {isPending ? "등록 중..." : "설교 등록"}
        </button>
      </form>
    </div>
  );
}
