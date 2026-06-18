import { RedirectsPageClient } from "@/components/admin/redirects/RedirectsPageClient";
import { getRedirects } from "@/lib/actions/redirects";

export const dynamic = "force-dynamic";

export default async function AdminRedirectsPage() {
  const redirects = await getRedirects();
  return <RedirectsPageClient redirects={redirects} />;
}
