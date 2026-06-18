"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import type { RedirectFormData } from "@/lib/types";

export async function getRedirects() {
  return prisma.redirect.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function createRedirect(data: RedirectFormData) {
  const redirect = await prisma.redirect.create({
    data: {
      sourceUrl: data.sourceUrl,
      targetUrl: data.targetUrl,
      permanent: data.permanent,
    },
  });
  revalidatePath("/admin/redirects");
  return redirect;
}

export async function updateRedirect(id: string, data: RedirectFormData) {
  const redirect = await prisma.redirect.update({
    where: { id },
    data: {
      sourceUrl: data.sourceUrl,
      targetUrl: data.targetUrl,
      permanent: data.permanent,
    },
  });
  revalidatePath("/admin/redirects");
  return redirect;
}

export async function deleteRedirect(id: string) {
  await prisma.redirect.delete({ where: { id } });
  revalidatePath("/admin/redirects");
}
