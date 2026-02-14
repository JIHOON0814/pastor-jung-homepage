"use server";

import { redirect } from "next/navigation";
import { createSermon, deleteSermon } from "@/lib/sermons";

export async function createSermonAction(
  _prevState: { error: string } | null,
  formData: FormData
) {
  const title = formData.get("title") as string;
  const date = formData.get("date") as string;
  const scripture = formData.get("scripture") as string;
  const content = formData.get("content") as string;

  if (!title || !date || !scripture || !content) {
    return { error: "모든 필드를 입력해 주세요." };
  }

  const sermon = createSermon({ title, date, scripture, content });
  redirect(`/sermons/${sermon.id}`);
}

export async function deleteSermonAction(formData: FormData) {
  const id = formData.get("id") as string;
  if (id) {
    deleteSermon(id);
  }
  redirect("/");
}
