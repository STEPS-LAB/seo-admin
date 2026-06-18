"use client";

import { useState } from "react";
import { RedirectsTable } from "@/components/admin/redirects/RedirectsTable";
import {
  createRedirect,
  deleteRedirect,
  updateRedirect,
} from "@/lib/actions/redirects";

type RedirectsPageClientProps = {
  redirects: Awaited<ReturnType<typeof import("@/lib/actions/redirects").getRedirects>>;
};

export function RedirectsPageClient({ redirects: initial }: RedirectsPageClientProps) {
  const [redirects, setRedirects] = useState(initial);

  const refresh = async () => {
    const { getRedirects } = await import("@/lib/actions/redirects");
    setRedirects(await getRedirects());
  };

  return (
    <RedirectsTable
      redirects={redirects}
      onCreate={async (data) => {
        await createRedirect(data);
        await refresh();
      }}
      onUpdate={async (id, data) => {
        await updateRedirect(id, data);
        await refresh();
      }}
      onDelete={async (id) => {
        await deleteRedirect(id);
        await refresh();
      }}
    />
  );
}
