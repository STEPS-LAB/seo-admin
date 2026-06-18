import { SeoPageClient } from "@/components/admin/seo/SeoPageClient";
import { getSeoByPageKey } from "@/lib/actions/seo";

export const dynamic = "force-dynamic";

export default async function AdminSeoPage() {
  const homeSeo = await getSeoByPageKey("home");
  return <SeoPageClient homeSeo={homeSeo} />;
}
