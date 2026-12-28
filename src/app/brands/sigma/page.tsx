import { StructuredBrandPage } from "@/components/brands/StructuredBrandPage";
import { getStructuredBrand } from "@/data/brand-pages";

const brand = getStructuredBrand("sigma");

export const metadata = {
  title: "Sigma | Sub-brand under Asian Paints PPG | The Colour Galaxy",
  description:
    "Explore Sigma premium protective coatings, a sub-brand under Asian Paints PPG, including Sigma 550 PU Paint and Sigma Epoxy MIO.",
};

export default function SigmaPage() {
  return <StructuredBrandPage brand={brand} />;
}
