import { StructuredBrandPage } from "@/components/brands/StructuredBrandPage";
import { getStructuredBrand } from "@/data/brand-pages";

const brand = getStructuredBrand("asian-paints-ppg");

export const metadata = {
  title: "Asian Paints PPG | Protective Coatings | The Colour Galaxy",
  description:
    "Explore Asian Paints PPG protective coatings including Apco Thane 674, PU Thinner 213, epoxy coatings, epoxy thinners, Apcomin Alkyd Primer Grey, Zinc Silicate Primer, and Rusto Cap.",
};

export default function AsianPaintsPpgPage() {
  return <StructuredBrandPage brand={brand} />;
}
