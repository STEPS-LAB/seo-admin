import { ProductsPageClient } from "@/components/admin/products/ProductsPageClient";
import { getProducts } from "@/lib/actions/products";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const data = await getProducts(1);
  return <ProductsPageClient initialData={data} />;
}
