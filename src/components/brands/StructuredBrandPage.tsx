import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Layers,
  Star,
  ShieldCheck,
} from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { SubpageHero } from "@/components/shared/SubpageHero";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { BrandSplashIntro } from "@/components/brands/BrandSplashIntro";
import { StructuredBrandData } from "@/data/brand-pages";
import type { ManagedProduct } from "@/lib/product-store";

interface StructuredBrandPageProps {
  brand: StructuredBrandData;
  dbProducts?: ManagedProduct[];
}

interface DynamicCategoryGroup {
  id: string;
  title: string;
  products: Array<{
    id: string;
    slug: string;
    name: string;
    subtitle?: string;
    categoryLabel: string;
    application?: string;
    description?: string;
    priorityBadge?: string;
    image?: string;
  }>;
}

function slugifyId(text: string): string {
  return (
    text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "general"
  );
}

export function StructuredBrandPage({
  brand,
  dbProducts = [],
}: StructuredBrandPageProps) {
  // Build category groups from live database products, preserving configured category order
  const dynamicCategories: DynamicCategoryGroup[] = (() => {
    if (dbProducts.length === 0) {
      return brand.categories.map((cat) => ({
        id: cat.id,
        title: cat.title,
        products: cat.products.map((p, idx) => ({
          id: `${cat.id}-${idx}`,
          slug: "",
          name: p.name,
          subtitle: p.subtitle,
          categoryLabel: p.categoryLabel || cat.title,
          application: p.application,
          description: p.description,
          priorityBadge: p.priorityBadge,
        })),
      }));
    }

    const groupMap = new Map<string, DynamicCategoryGroup>();
    for (const templateCat of brand.categories) {
      groupMap.set(templateCat.title.toLowerCase(), {
        id: templateCat.id,
        title: templateCat.title,
        products: [],
      });
    }

    for (const p of dbProducts) {
      const catTitle = (p.subCategory || p.category || "General").trim();
      const key = catTitle.toLowerCase();
      if (!groupMap.has(key)) {
        groupMap.set(key, {
          id: slugifyId(catTitle),
          title: catTitle,
          products: [],
        });
      }

      const group = groupMap.get(key)!;
      group.products.push({
        id: p.id,
        slug: p.slug,
        name: p.name,
        subtitle: p.subtitle || p.specs?.Type || undefined,
        categoryLabel: p.category,
        application:
          p.applications.length > 0
            ? p.applications.join(", ")
            : p.specs?.Application || undefined,
        description: p.description || p.shortDescription || undefined,
        priorityBadge:
          p.priorityBadge || (p.isFeatured ? "Featured" : undefined),
        image: p.image && p.image !== brand.logo ? p.image : undefined,
      });
    }

    return Array.from(groupMap.values()).filter((g) => g.products.length > 0);
  })();

  const totalProducts = dynamicCategories.reduce(
    (sum, cat) => sum + cat.products.length,
    0
  );

  return (
    <div className="min-h-screen flex flex-col bg-tcg-dotted text-[#0D0E14]">
      {brand.splashLogo && (
        <BrandSplashIntro name={brand.name} logo={brand.splashLogo} />
      )}
      <TopContactBar />
      <Header />

      <SubpageHero
        eyebrow={brand.heroEyebrow}
        title={brand.heroTitle}
        highlight={brand.heroHighlight}
        description={brand.tagline}
        breadcrumb={[
          { label: "Brands", href: "/brands" },
          ...(brand.parentBrand
            ? [
                {
                  label: brand.parentBrand.name,
                  href: `/brands/${brand.parentBrand.slug}`,
                },
              ]
            : []),
          { label: brand.name },
        ]}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Link
            href="/brands"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-black transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Brand Directory
          </Link>

          <div className="inline-flex flex-wrap items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#E6E4DF] text-[11px] font-mono text-[#525563]">
            {brand.hierarchyPath.map((step, idx) => (
              <span key={step} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight className="w-3 h-3 text-gray-400 shrink-0" />
                )}
                <span
                  className={
                    idx === 0 ? "font-bold text-[#0D0E14]" : "font-medium"
                  }
                >
                  {step}
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* Brand Overview Header */}
        <div className="pb-8 border-b border-neutral-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="w-56 h-20 rounded-xl bg-white border border-[#E6E4DF] px-4 py-3 relative flex items-center justify-center shrink-0 shadow-sm">
              <Image
                src={brand.logo}
                alt={`${brand.name} Logo`}
                width={210}
                height={56}
                unoptimized
                style={{ width: "auto", height: "auto" }}
                className="object-contain max-h-14 max-w-full"
              />
            </div>
            <div>
              {brand.displayBadge && (
                <span
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-full mb-2 text-white"
                  style={{ backgroundColor: brand.secondaryColor }}
                >
                  {brand.displayBadge}
                </span>
              )}
              <h2
                className="text-2xl sm:text-3xl font-extrabold tracking-tight"
                style={{ color: brand.accentColor }}
              >
                {brand.name}
              </h2>
              <p className="text-sm text-neutral-600 mt-1 max-w-2xl leading-relaxed">
                {brand.tagline}
              </p>
              <p className="text-xs font-mono text-[#525563] mt-2">
                {dynamicCategories.length}{" "}
                {dynamicCategories.length === 1 ? "Category" : "Categories"} ·{" "}
                {totalProducts} {totalProducts === 1 ? "Product" : "Products"} ·
                No public prices (enquiry only)
              </p>
            </div>
          </div>

          <Link
            href={`/request-a-quote?brand=${encodeURIComponent(brand.name)}`}
            className="px-6 py-3 rounded-lg text-white font-semibold text-xs uppercase tracking-wider transition shrink-0 inline-flex items-center gap-2 hover:opacity-90 shadow-sm"
            style={{ backgroundColor: brand.accentColor }}
          >
            <span>Request {brand.name} Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category Jump Navigation */}
        <div className="flex flex-wrap gap-2.5">
          {dynamicCategories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="px-4 py-2 rounded-full bg-white border border-[#E6E4DF] hover:border-[#0D0E14] text-xs font-bold text-[#0D0E14] transition inline-flex items-center gap-2 shadow-sm"
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: brand.accentColor }}
              />
              <span>{cat.title}</span>
              <span className="text-[11px] font-mono text-[#525563]">
                ({cat.products.length})
              </span>
            </a>
          ))}
        </div>

        {/* Category Sections & Product Cards */}
        <div className="space-y-12">
          {dynamicCategories.map((cat) => (
            <section
              key={cat.id}
              id={cat.id}
              className="scroll-mt-28 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E6E4DF]">
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: brand.accentColor }}
                  >
                    <Layers className="w-4 h-4" />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0D0E14] tracking-tight">
                    {cat.title}
                  </h3>
                </div>
                <span className="text-xs font-mono text-[#525563]">
                  {cat.products.length}{" "}
                  {cat.products.length === 1 ? "item" : "items"}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cat.products.map((product) => {
                  const isPriority = Boolean(product.priorityBadge);
                  return (
                    <div
                      key={product.id}
                      className={`rounded-2xl bg-white border transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 flex flex-col justify-between overflow-hidden ${
                        isPriority
                          ? "md:col-span-2 lg:col-span-3 border-[#F36F21] shadow-md"
                          : "border-[#E6E4DF]"
                      }`}
                    >
                      <div
                        className="h-1 w-full"
                        style={{
                          backgroundColor: isPriority
                            ? "#F36F21"
                            : brand.accentColor,
                        }}
                      />
                      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center gap-2">
                            {isPriority && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFF6F0] text-[#F36F21] border border-[#F36F21]/30 text-[10px] font-mono font-bold uppercase tracking-wider">
                                <Star className="w-3 h-3 fill-[#F36F21]" />
                                {product.priorityBadge}
                              </span>
                            )}
                            <span
                              className="inline-block px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider text-white"
                              style={{ backgroundColor: brand.accentColor }}
                            >
                              {product.categoryLabel || cat.title}
                            </span>
                          </div>

                          {product.image && (
                            <div className="h-32 rounded-xl bg-[#FAF9F7] border border-[#E6E4DF] p-3 flex items-center justify-center">
                              <Image
                                src={product.image}
                                alt={product.name}
                                width={160}
                                height={110}
                                unoptimized
                                style={{ width: "auto", height: "auto" }}
                                className="object-contain max-h-24 max-w-full"
                              />
                            </div>
                          )}

                          <div>
                            <h4
                              className={`font-display font-extrabold text-[#0D0E14] tracking-tight ${
                                isPriority
                                  ? "text-2xl sm:text-3xl"
                                  : "text-lg"
                              }`}
                            >
                              {product.slug ? (
                                <Link
                                  href={`/products/${product.slug}`}
                                  className="hover:underline"
                                >
                                  {product.name}
                                </Link>
                              ) : (
                                product.name
                              )}
                            </h4>
                            {product.subtitle && (
                              <p className="text-xs font-semibold text-[#525563] mt-1">
                                {product.subtitle}
                              </p>
                            )}
                          </div>

                          {product.application && (
                            <p className="text-xs text-[#272935] leading-relaxed">
                              <span className="font-bold text-[#0D0E14]">
                                Application:{" "}
                              </span>
                              {product.application}
                            </p>
                          )}

                          {product.description && (
                            <p className="text-xs sm:text-sm text-[#525563] leading-relaxed">
                              {product.description}
                            </p>
                          )}
                        </div>

                        <div className="pt-4 border-t border-[#F0F0F0] flex flex-wrap items-center justify-between gap-3">
                          <span className="text-[11px] font-mono uppercase tracking-wider text-[#525563]">
                            Price on enquiry
                          </span>
                          <Link
                            href={`/request-a-quote?brand=${encodeURIComponent(brand.name)}&product=${encodeURIComponent(product.name)}`}
                            className="px-4 py-2 rounded-lg text-white font-bold text-xs uppercase tracking-wider transition hover:opacity-90 inline-flex items-center gap-1.5"
                            style={{
                              backgroundColor: isPriority
                                ? "#F36F21"
                                : brand.accentColor,
                            }}
                          >
                            <span>Get Best Price</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Parent / Sub-brand Relationship Card */}
        {brand.subBrand && (
          <Link
            href={`/brands/${brand.subBrand.slug}`}
            className="group block p-6 sm:p-8 rounded-2xl bg-white border border-[#E6E4DF] hover:border-[#0072CE] hover:shadow-md transition-all"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                  Sub-brand under {brand.name}
                </span>
                <h3 className="font-display text-xl font-extrabold text-[#0D0E14] group-hover:text-[#0072CE] transition-colors">
                  {brand.subBrand.name} — Premium Protective Coatings
                </h3>
                <p className="text-xs text-[#525563] max-w-2xl leading-relaxed">
                  {brand.subBrand.note}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B3B6E] text-white text-xs font-bold uppercase tracking-wider shrink-0">
                <span>View {brand.subBrand.name}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </Link>
        )}

        {brand.parentBrand && (
          <Link
            href={`/brands/${brand.parentBrand.slug}`}
            className="group block p-6 sm:p-8 rounded-2xl bg-white border border-[#E6E4DF] hover:border-[#E1251B] hover:shadow-md transition-all"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#E1251B]">
                  Parent Brand
                </span>
                <h3 className="font-display text-xl font-extrabold text-[#0D0E14] group-hover:text-[#E1251B] transition-colors">
                  {brand.parentBrand.name} — Protective Coatings
                </h3>
                <p className="text-xs text-[#525563] max-w-2xl leading-relaxed">
                  {brand.parentBrand.note}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#E1251B] text-white text-xs font-bold uppercase tracking-wider shrink-0">
                <span>View {brand.parentBrand.name}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </Link>
        )}

        {/* Authenticity & Quotation Strip */}
        <div className="pt-10 border-t border-neutral-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0D0E14]">
              <ShieldCheck
                className="w-4 h-4"
                style={{ color: brand.accentColor }}
              />
              <span>Genuine {brand.name} Supply · Pune &amp; Pimpri-Chinchwad</span>
            </div>
            <p className="text-xs text-neutral-600">
              Submit your product list or batch requirement to receive official trade pricing.
            </p>
          </div>
          <Link
            href={`/request-a-quote?brand=${encodeURIComponent(brand.name)}`}
            className="px-6 py-3 rounded-lg text-white font-semibold text-xs uppercase tracking-wider transition shrink-0 hover:opacity-90"
            style={{ backgroundColor: brand.accentColor }}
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
