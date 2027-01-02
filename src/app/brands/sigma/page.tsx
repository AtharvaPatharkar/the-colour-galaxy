import { StructuredBrandPage } from "@/components/brands/StructuredBrandPage";
import { getStructuredBrand } from "@/data/brand-pages";
import { listManagedProducts } from "@/lib/product-store";

export const dynamic = "force-dynamic";

const brand = getStructuredBrand("sigma");

export const metadata = {
  title: "Sigma | Premium Protective Coatings | The Colour Galaxy",
  description:
    "Explore Sigma PU Coatings (Sigma 550 PU Paint) and Epoxy Coatings (Sigma Epoxy MIO), a sub-brand under Asian Paints PPG.",
};

export default async function SigmaPage() {
  const dbProducts = await listManagedProducts({ brandSlug: "sigma" });
  return <StructuredBrandPage brand={brand} dbProducts={dbProducts} />;
}
