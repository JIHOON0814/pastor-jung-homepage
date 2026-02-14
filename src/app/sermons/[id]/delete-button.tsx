"use client";

import { deleteSermonAction } from "@/app/admin/actions";

export default function DeleteButton({ sermonId }: { sermonId: string }) {
  return (
    <form
      action={deleteSermonAction}
      onSubmit={(e) => {
        if (!confirm("정말로 이 설교를 삭제하시겠습니까?")) {
          e.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={sermonId} />
      <button
        type="submit"
        className="text-sm text-red-500 transition-colors hover:text-red-700"
      >
        삭제
      </button>
    </form>
  );
}
