import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { SubpageHero } from "@/components/shared/SubpageHero";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { BrandSplashIntro } from "@/components/brands/BrandSplashIntro";
import { BRANDS_LIST } from "@/data/catalogue";
import { listManagedProducts } from "@/lib/product-store";

export const dynamic = "force-dynamic";

interface BrandPageProps {
  params: Promise<{ slug: string }>;
}

const BRAND_ACCENTS: Record<string, string> = {
  norton: "#17428C",
  "3m": "#FF0000",
  "esdee-paints": "#E11D48",
  greenovoc: "#10B981",
};

export default async function BrandDetailPage({ params }: BrandPageProps) {
  const { slug } = await params;
  const brand = BRANDS_LIST.find((b) => b.slug === slug);

  if (!brand) {
    notFound();
  }

  const brandColor = BRAND_ACCENTS[brand.slug] || "#17479E";
  const brandProducts = await listManagedProducts({ brandSlug: brand.slug });

  return (
    <div className="min-h-screen flex flex-col bg-tcg-dotted text-[#0D0E14]">
      <BrandSplashIntro name={brand.name} logo={brand.logo} />
      <TopContactBar />
      <Header />

      <SubpageHero
        eyebrow="Authorized Brand Portfolio"
        title={brand.name}
        highlight="Products & Solutions"
        description={brand.tagline}
        breadcrumb={[{ label: "Brands", href: "/brands" }, { label: brand.name }]}
      />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full space-y-12">
        <Link
          href="/brands"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-black transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Brand Directory
        </Link>

        {/* Editorial Brand Header */}
        <div className="pb-8 border-b border-neutral-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-6">
            <div className="w-28 h-20 relative flex items-center justify-center shrink-0">
              <Image
                src={brand.logo}
                alt={`${brand.name} Logo`}
                width={130}
                height={55}
                unoptimized
                style={{ width: "auto", height: "auto" }}
                className="object-contain max-h-14 max-w-full"
              />
            </div>
            <div>
              <h2
                className="text-2xl sm:text-3xl font-extrabold tracking-tight"
                style={{ color: brandColor }}
              >
                {brand.name}
              </h2>
              <p className="text-sm text-neutral-600 mt-1 max-w-2xl leading-relaxed">
                {brand.tagline}
              </p>
            </div>
          </div>

          <Link
            href={`/request-a-quote?brand=${encodeURIComponent(brand.name)}`}
            className="px-6 py-3 rounded-lg text-white font-semibold text-xs uppercase tracking-wider transition shrink-0 flex items-center gap-2 hover:opacity-90"
            style={{ backgroundColor: brandColor }}
          >
            <span>Request {brand.name} Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Product Grid */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-extrabold text-[#0D0E14]">
              Available {brand.name} Catalogue
            </h3>
            <span className="text-xs text-gray-500 font-medium">
              Showing {brandProducts.length} items
            </span>
          </div>

          {brandProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {brandProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 px-4 bg-white border border-slate-200 rounded-2xl space-y-3">
              <p className="text-base font-bold text-gray-700">
                Full {brand.name} range available on enquiry
              </p>
              <p className="text-xs text-gray-500">
                Contact our sales desk to order any specific {brand.name} product code, roll, can, or carton.
              </p>
              <Link
                href={`/request-a-quote?brand=${encodeURIComponent(brand.name)}`}
                className="inline-block px-5 py-2.5 rounded text-white font-bold text-xs uppercase hover:opacity-90"
                style={{ backgroundColor: brandColor }}
              >
                Submit {brand.name} Enquiry
              </Link>
            </div>
          )}
        </div>

        {/* Brand Specific Quotation Strip */}
        <div className="pt-10 border-t border-neutral-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div>
            <h3 className="text-lg font-bold text-[#0D0E14]">
              Need Bulk Rates for {brand.name}?
            </h3>
            <p className="text-xs text-neutral-600 mt-1">
              We supply commercial cartons and wholesale lots directly to bodyshops across Pune.
            </p>
          </div>
          <Link
            href={`/request-a-quote?brand=${encodeURIComponent(brand.name)}`}
            className="px-6 py-3 rounded-lg text-white font-semibold text-xs uppercase tracking-wider transition shrink-0 hover:opacity-90"
            style={{ backgroundColor: brandColor }}
          >
            Request {brand.name} Quotation
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
