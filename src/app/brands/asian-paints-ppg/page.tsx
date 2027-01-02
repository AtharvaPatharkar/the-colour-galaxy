import { StructuredBrandPage } from "@/components/brands/StructuredBrandPage";
import { getStructuredBrand } from "@/data/brand-pages";
import { listManagedProducts } from "@/lib/product-store";

export const dynamic = "force-dynamic";

const brand = getStructuredBrand("asian-paints-ppg");

export const metadata = {
  title: "Asian Paints PPG | Protective Coatings | The Colour Galaxy",
  description:
    "Explore Asian Paints PPG protective coatings including Apco Thane 674, PU Thinner 213, epoxy coatings, epoxy thinners, Apcomin Alkyd Primer Grey, Zinc Silicate Primer, and Rusto Cap.",
};

export default async function AsianPaintsPpgPage() {
  const dbProducts = await listManagedProducts({ brandSlug: "asian-paints-ppg" });
  return <StructuredBrandPage brand={brand} dbProducts={dbProducts} />;
}
