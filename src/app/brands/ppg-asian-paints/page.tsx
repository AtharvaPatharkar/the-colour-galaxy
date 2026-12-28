import { StructuredBrandPage } from "@/components/brands/StructuredBrandPage";
import { getStructuredBrand } from "@/data/brand-pages";

const brand = getStructuredBrand("ppg-asian-paints");

export const metadata = {
  title: "PPG Asian Paints | Automotive & Industrial | The Colour Galaxy",
  description:
    "Explore PPG Asian Paints products including Autocolour 2K Paint, Bilux PU Paint, BLX Metallic Paint, BLX PU Paint, supporting PU products, ASPA QD Paints, and Deltron.",
};

export default function PpgAsianPaintsPage() {
  return <StructuredBrandPage brand={brand} />;
}
