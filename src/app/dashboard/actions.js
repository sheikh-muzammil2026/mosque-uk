"use server";

import { revalidatePath, updateTag } from "next/cache";

export async function revalidateMosqueSite() {
  updateTag("mosque-config");
  revalidatePath("/");
  revalidatePath("/tv");
  return { revalidated: true, timestamp: Date.now() };
}
