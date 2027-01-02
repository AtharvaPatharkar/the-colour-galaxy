import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { SubpageHero } from "@/components/shared/SubpageHero";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { ProductsCatalogueClient } from "@/components/catalogue/ProductsCatalogueClient";
import { listManagedProducts } from "@/lib/product-store";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Product Catalogue & Refinish Systems | The Colour Galaxy | Pune",
  description:
    "Browse automotive refinish paints, industrial protective coatings, abrasives, polishing systems, and paint accessories.",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams?: Promise<{ brand?: string; category?: string }>;
}) {
  const [products, resolvedParams] = await Promise.all([
    listManagedProducts(),
    searchParams ? searchParams : Promise.resolve({} as { brand?: string; category?: string }),
  ]);

  return (
    <div className="min-h-screen flex flex-col bg-tcg-dotted text-[#0D0E14]">
      <TopContactBar />
      <Header />

      <SubpageHero
        eyebrow="OEM Formulations · Commercial Systems · Batch Stock"
        title="Product Catalogue &"
        highlight="Solutions"
        description="Explore our trade portfolio of automotive refinish paints, high-performance protective coatings, precision abrasives, and computerized shade formulation systems."
        breadcrumb={[{ label: "Products Catalogue" }]}
      />

      <ProductsCatalogueClient
        products={products}
        initialBrand={resolvedParams.brand || "all"}
        initialCategory={resolvedParams.category || "all"}
      />

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
