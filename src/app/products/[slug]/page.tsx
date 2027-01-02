import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  ArrowLeft,
  Layers,
  ShieldCheck,
  FileCheck2,
  CheckCircle2,
} from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp, WhatsAppIcon } from "@/components/shared/FloatingWhatsApp";
import { getManagedProductBySlug } from "@/lib/product-store";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const BRAND_COLORS: Record<string, string> = {
  Norton: "#17428C",
  "3M": "#FF0000",
  "Esdee Paints": "#E11D48",
  Greenovoc: "#10B981",
  "PPG Asian Paints": "#0072CE",
  "Asian Paints PPG": "#E1251B",
  Sigma: "#0B3B6E",
};

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getManagedProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const brandColor = BRAND_COLORS[product.brand] || "#17479E";
  const specEntries = Object.entries(product.specs || {});

  return (
    <div className="min-h-screen flex flex-col bg-tcg-dotted text-[#0D0E14]">
      <TopContactBar />
      <Header />

      {/* Breadcrumb Bar */}
      <div className="bg-tcg-dotted text-[#0D0E14] border-t border-[#E6E4DF] py-6 px-4 border-b border-[#262626]">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs text-gray-500">
          <Link href="/" className="hover:text-[#532C8C] transition">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/products" className="hover:text-[#532C8C] transition">
            Products
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-700">{product.category}</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#532C8C] font-semibold truncate max-w-[200px] sm:max-w-none">
            {product.name}
          </span>
        </div>
      </div>

      {/* Product Detail Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-black mb-8 transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Catalogue
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Visual Showcase */}
          <div className="lg:col-span-5 space-y-4">
            <div
              className="p-10 rounded-2xl flex flex-col items-center justify-center min-h-[380px] relative overflow-hidden"
              style={{
                background: `radial-gradient(circle at 50% 55%, ${brandColor}16 0%, #F8FAFC 75%)`,
              }}
            >
              <span
                className="absolute top-4 left-4 px-3 py-1 rounded-full text-white text-xs font-bold tracking-wider uppercase shadow-sm"
                style={{ backgroundColor: brandColor }}
              >
                {product.brand}
              </span>
              {product.sku && (
                <span className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-white/90 text-gray-700 text-[11px] font-mono font-bold shadow-sm">
                  {product.sku}
                </span>
              )}
              <Image
                src={product.image}
                alt={product.name}
                width={360}
                height={320}
                unoptimized
                style={{ width: "auto", height: "auto" }}
                className="object-contain max-h-72 max-w-full drop-shadow-md"
                priority
              />
            </div>

            <div className="p-4 rounded-xl border border-[#E5E5E5] bg-[#F9F9F9] text-xs text-gray-600 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-gray-800">
                <ShieldCheck className="w-4 h-4 text-[#532C8C]" />
                Genuine Certified Product
              </div>
              <p>
                Direct supply from authorized manufacturer/distributor channels with complete batch traceability.
              </p>
            </div>
          </div>

          {/* Right Column: Information & Enquiries */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-[#532C8C] uppercase tracking-wider">
                  {product.category}
                </span>
                {product.stockStatus && (
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#F5F0FC] text-[#532C8C] font-semibold">
                    {product.stockStatus}
                  </span>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0D0E14]">
                {product.name}
              </h1>
              {product.subtitle && (
                <p className="text-sm font-semibold text-[#525563]">
                  {product.subtitle}
                </p>
              )}
              <p className="text-sm text-[#555555] leading-relaxed">
                {product.description || product.shortDescription}
              </p>
            </div>

            {/* Strict Business Model Banner: No Public Price */}
            <div className="p-5 rounded-xl bg-white border border-[#E6E4DF] space-y-4 border-l-4 border-l-[#532C8C] shadow-sm">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-xs text-gray-500">Pricing Policy</span>
                  <div className="text-lg font-bold text-[#532C8C]">
                    Wholesale &amp; Retail Quotation Only
                  </div>
                </div>
                <span className="text-[11px] px-2.5 py-1 rounded bg-[#222222] text-gray-100 font-medium">
                  Enquiry Driven
                </span>
              </div>
              <p className="text-xs text-gray-600">
                To obtain competitive volume rates, trade discounts, or workshop bulk supply pricing, please submit a quotation request.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={`/request-a-quote?product=${encodeURIComponent(product.name)}&brand=${encodeURIComponent(product.brand)}`}
                  className="flex-1 py-3 px-5 rounded text-white font-extrabold text-xs uppercase tracking-wider text-center transition shadow-md hover:opacity-90"
                  style={{ backgroundColor: brandColor }}
                >
                  Request Official Quotation
                </Link>
                <a
                  href={`https://wa.me/918956410826?text=Hello%20The%20Colour%20Galaxy,%20I%20am%20interested%20in%20${encodeURIComponent(product.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-5 rounded bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-1.5"
                >
                  <WhatsAppIcon className="w-4 h-4" /> WhatsApp
                </a>
              </div>
            </div>

            {/* Technical Specifications */}
            {specEntries.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-[#0D0E14] pb-2 border-b border-gray-200 flex items-center gap-2">
                  <FileCheck2 className="w-5 h-5 text-[#532C8C]" />
                  Technical Specifications
                </h3>
                <div className="rounded-xl border border-[#E5E5E5] overflow-hidden">
                  <table className="w-full text-left text-xs">
                    <tbody className="divide-y divide-gray-100">
                      {specEntries.map(([label, val], idx) => (
                        <tr
                          key={label}
                          className={idx % 2 === 0 ? "bg-[#F9F9F9]" : "bg-white"}
                        >
                          <td className="p-3 font-semibold text-gray-700 w-1/3">
                            {label}
                          </td>
                          <td className="p-3 text-gray-600">{val}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Applications */}
            {product.applications.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-[#0D0E14] pb-2 border-b border-gray-200 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[#532C8C]" />
                  Recommended Applications
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.applications.map((app) => (
                    <span
                      key={app}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F3F3F3] border border-[#E5E5E5] text-xs text-gray-800 font-medium"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#532C8C]" />
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
