import { StructuredBrandPage } from "@/components/brands/StructuredBrandPage";
import { getStructuredBrand } from "@/data/brand-pages";
import { listManagedProducts } from "@/lib/product-store";

export const dynamic = "force-dynamic";

const brand = getStructuredBrand("ppg-asian-paints");

export const metadata = {
  title: "PPG Asian Paints | Automotive & Industrial | The Colour Galaxy",
  description:
    "Explore PPG Asian Paints products including Autocolour 2K Paint, Bilux PU Paint, BLX Metallic Paint, BLX PU Paint, supporting PU products, ASPA QD Paints, and Deltron.",
};

export default async function PpgAsianPaintsPage() {
  const dbProducts = await listManagedProducts({ brandSlug: "ppg-asian-paints" });
  return <StructuredBrandPage brand={brand} dbProducts={dbProducts} />;
}
