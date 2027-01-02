import crypto from "crypto";
import { Prisma, StorageProvider } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import {
  INITIAL_PRODUCTS,
  BRANDS_LIST,
  CATEGORIES_LIST,
  ProductItem,
} from "@/data/catalogue";
import { STRUCTURED_BRAND_PAGES } from "@/data/brand-pages";
import { removeStoredImage } from "@/lib/imagekit";

export const ALL_PRODUCT_BRANDS = [
  { name: "3M", slug: "3m", logo: "/assets/brands/3m.svg" },
  { name: "Norton", slug: "norton", logo: "/assets/brands/norton.png" },
  { name: "Esdee Paints", slug: "esdee-paints", logo: "/assets/brands/esdee.png" },
  { name: "Greenovoc", slug: "greenovoc", logo: "/assets/brands/greenovoc.svg" },
  { name: "PPG Asian Paints", slug: "ppg-asian-paints", logo: "/assets/brands/ppg-asian-paints.svg" },
  { name: "Asian Paints PPG", slug: "asian-paints-ppg", logo: "/assets/brands/asian-paints-ppg.png" },
  { name: "Sigma", slug: "sigma", logo: "/assets/brands/sigma.png" },
];

export const ALL_PRODUCT_CATEGORIES = [
  { name: "Automotive Paints", slug: "automotive-paints" },
  { name: "Industrial Paints", slug: "industrial-paints" },
  { name: "Automotive Refinish", slug: "automotive-refinish" },
  { name: "Abrasives & Sanding", slug: "abrasives-sanding" },
  { name: "Polishing & Finishing", slug: "polishing-finishing" },
  { name: "Paint Accessories", slug: "paint-accessories" },
  { name: "Colour Matching", slug: "colour-matching-solutions" },
];

export interface ManagedProduct extends ProductItem {
  sku: string;
  description: string;
  subCategory: string;
  subtitle: string;
  priorityBadge: string;
  stockStatus: string;
  stockUnit: string;
  isActive: boolean;
  sortOrder: number;
  imageFileId: string | null;
  storageProvider: "imagekit" | "local" | "url";
  createdAt: string;
  updatedAt: string;
}

export interface ProductUpsertInput {
  name: string;
  slug?: string;
  sku?: string;
  brand: string;
  category: string;
  subCategory?: string;
  subtitle?: string;
  priorityBadge?: string;
  shortDescription?: string;
  description?: string;
  applications?: string[];
  specs?: Record<string, string>;
  stockStatus?: string;
  stockUnit?: string;
  isFeatured?: boolean;
  isActive?: boolean;
  sortOrder?: number;
  image?: string;
  imageFileId?: string | null;
  storageProvider?: "imagekit" | "local" | "url";
  removeImage?: boolean;
}

interface StoredFeaturesJson {
  applications?: string[];
  subCategory?: string;
  subtitle?: string;
  priorityBadge?: string;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 180) || `product-${Date.now()}`;
}

function getBrandLogo(brandName: string): string {
  const found =
    ALL_PRODUCT_BRANDS.find(
      (b) => b.name.toLowerCase() === brandName.toLowerCase()
    ) ||
    BRANDS_LIST.find((b) => b.name.toLowerCase() === brandName.toLowerCase());
  return found?.logo || "/assets/brands/3m.svg";
}

function mapStructuredCategoryToMain(
  brandSlug: string,
  catId: string
): string {
  if (brandSlug === "ppg-asian-paints") {
    if (catId === "industrial-paints") return "Industrial Paints";
    if (catId === "pu-supporting-products") return "Paint Accessories";
    if (catId === "automotive-refinish" || catId === "other-automotive-products") {
      return "Automotive Refinish";
    }
    return "Automotive Paints";
  }
  return "Industrial Paints";
}

const globalForSeed = globalThis as unknown as {
  tcgProductSeedPromise?: Promise<void>;
};

async function runSeedProducts(): Promise<void> {
  const existingCount = await prisma.product.count();
  if (existingCount > 0) return;

  // Ensure brands exist
  const brandIdMap = new Map<string, string>();
  for (let i = 0; i < ALL_PRODUCT_BRANDS.length; i++) {
    const b = ALL_PRODUCT_BRANDS[i];
    const rec = await prisma.brand.upsert({
      where: { slug: b.slug },
      update: { name: b.name, isActive: true, sortOrder: i },
      create: {
        name: b.name,
        slug: b.slug,
        isFeatured: true,
        isActive: true,
        sortOrder: i,
      },
    });
    brandIdMap.set(b.name.toLowerCase(), rec.id);
  }

  // Ensure categories exist
  const categoryIdMap = new Map<string, string>();
  for (let i = 0; i < ALL_PRODUCT_CATEGORIES.length; i++) {
    const c = ALL_PRODUCT_CATEGORIES[i];
    const catMeta = CATEGORIES_LIST.find((x) => x.slug === c.slug);
    const rec = await prisma.category.upsert({
      where: { slug: c.slug },
      update: { name: c.name, isActive: true, sortOrder: i },
      create: {
        name: c.name,
        slug: c.slug,
        description: catMeta?.description || null,
        isActive: true,
        sortOrder: i,
      },
    });
    categoryIdMap.set(c.name.toLowerCase(), rec.id);
  }

  // Seed INITIAL_PRODUCTS
  for (let i = 0; i < INITIAL_PRODUCTS.length; i++) {
    const p = INITIAL_PRODUCTS[i];
    const brandId = brandIdMap.get(p.brand.toLowerCase());
    const categoryId = categoryIdMap.get(p.category.toLowerCase());
    if (!brandId || !categoryId) continue;

    const media = await prisma.mediaAsset.create({
      data: {
        fileName: p.image.split("/").pop() || `${p.slug}.png`,
        originalFileName: p.image.split("/").pop() || `${p.slug}.png`,
        fileType: "image/png",
        fileSize: BigInt(0),
        storageProvider: StorageProvider.OTHER,
        storageKey: p.image,
        publicUrl: p.image,
        altText: p.name,
        isPublic: true,
      },
    });

    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        name: p.name,
        slug: p.slug,
        sku: p.id.toUpperCase(),
        brandId,
        categoryId,
        shortDescription: p.shortDescription.slice(0, 500),
        description: p.shortDescription,
        features: {
          applications: p.applications,
          subCategory: p.category,
        },
        specifications: p.specs,
        stockStatus: "In Stock",
        stockUnit: "Unit",
        isFeatured: Boolean(p.isFeatured),
        isActive: true,
        sortOrder: i,
        images: {
          create: {
            mediaAssetId: media.id,
            altText: p.name,
            isPrimary: true,
            sortOrder: 0,
          },
        },
      },
    });
  }

  // Seed STRUCTURED_BRAND_PAGES products (PPG Asian Paints, Asian Paints PPG, Sigma)
  let offset = INITIAL_PRODUCTS.length;
  for (const brand of STRUCTURED_BRAND_PAGES) {
    const brandId = brandIdMap.get(brand.name.toLowerCase());
    if (!brandId) continue;

    for (const cat of brand.categories) {
      const mainCategory = mapStructuredCategoryToMain(brand.slug, cat.id);
      const categoryId = categoryIdMap.get(mainCategory.toLowerCase());
      if (!categoryId) continue;

      for (const prod of cat.products) {
        const slug = slugify(`${brand.slug}-${prod.name}`);
        const media = await prisma.mediaAsset.create({
          data: {
            fileName: brand.logo.split("/").pop() || `${slug}.png`,
            originalFileName: brand.logo.split("/").pop() || `${slug}.png`,
            fileType: brand.logo.endsWith(".svg") ? "image/svg+xml" : "image/png",
            fileSize: BigInt(0),
            storageProvider: StorageProvider.OTHER,
            storageKey: brand.logo,
            publicUrl: brand.logo,
            altText: prod.name,
            isPublic: true,
          },
        });

        const shortDesc =
          prod.description ||
          prod.application ||
          prod.subtitle ||
          `${brand.name} ${prod.name} — ${cat.title}`;

        const specs: Record<string, string> = {
          Division: cat.title,
          ...(prod.subtitle ? { Type: prod.subtitle } : {}),
          ...(prod.application ? { Application: prod.application } : {}),
        };

        await prisma.product.upsert({
          where: { slug },
          update: {},
          create: {
            name: prod.name,
            slug,
            brandId,
            categoryId,
            shortDescription: shortDesc.slice(0, 500),
            description: prod.description || shortDesc,
            features: {
              applications: prod.application ? [prod.application] : [cat.title],
              subCategory: cat.title,
              subtitle: prod.subtitle || "",
              priorityBadge: prod.priorityBadge || "",
            },
            specifications: specs,
            stockStatus: "Enquiry Only",
            stockUnit: "Litre",
            isFeatured: Boolean(prod.priorityBadge),
            isActive: true,
            sortOrder: offset++,
            images: {
              create: {
                mediaAssetId: media.id,
                altText: prod.name,
                isPrimary: true,
                sortOrder: 0,
              },
            },
          },
        });
      }
    }
  }
}

export async function ensureSeededProducts(): Promise<void> {
  if (!globalForSeed.tcgProductSeedPromise) {
    globalForSeed.tcgProductSeedPromise = runSeedProducts().catch((err) => {
      globalForSeed.tcgProductSeedPromise = undefined;
      throw err;
    });
  }
  await globalForSeed.tcgProductSeedPromise;
}

type PrismaProductWithRelations = Prisma.ProductGetPayload<{
  include: {
    brand: true;
    category: true;
    images: {
      include: { mediaAsset: true };
      orderBy: { sortOrder: "asc" };
    };
  };
}>;

function mapPrismaProduct(row: PrismaProductWithRelations): ManagedProduct {
  const features = (row.features as StoredFeaturesJson | null) || {};
  const specs = (row.specifications as Record<string, string> | null) || {};
  const primaryImage =
    row.images.find((img) => img.isPrimary) || row.images[0] || null;
  const media = primaryImage?.mediaAsset;
  const imageUrl = media?.publicUrl || media?.storageKey || "";

  let storageProvider: "imagekit" | "local" | "url" = "url";
  if (media?.storageProvider === StorageProvider.IMAGEKIT) {
    storageProvider = "imagekit";
  } else if (imageUrl.startsWith("/uploads/") || imageUrl.startsWith("/assets/")) {
    storageProvider = "local";
  }

  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    sku: row.sku || "",
    brand: row.brand.name,
    brandLogo: getBrandLogo(row.brand.name),
    category: row.category.name,
    subCategory: features.subCategory || row.category.name,
    subtitle: features.subtitle || "",
    priorityBadge: features.priorityBadge || "",
    shortDescription: row.shortDescription || "",
    description: row.description || row.shortDescription || "",
    applications: Array.isArray(features.applications) ? features.applications : [],
    specs,
    image: imageUrl || getBrandLogo(row.brand.name),
    isFeatured: row.isFeatured,
    isActive: row.isActive,
    stockStatus: row.stockStatus || "In Stock",
    stockUnit: row.stockUnit || "Unit",
    sortOrder: row.sortOrder,
    imageFileId:
      media?.storageProvider === StorageProvider.IMAGEKIT
        ? media.storageKey
        : null,
    storageProvider,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

async function resolveBrandAndCategory(brandName: string, categoryName: string) {
  const cleanBrand = brandName.trim() || "3M";
  const brandMeta = ALL_PRODUCT_BRANDS.find(
    (b) => b.name.toLowerCase() === cleanBrand.toLowerCase()
  );
  const brandSlug = brandMeta?.slug || slugify(cleanBrand);
  const brand = await prisma.brand.upsert({
    where: { slug: brandSlug },
    update: { name: brandMeta?.name || cleanBrand, isActive: true },
    create: {
      name: brandMeta?.name || cleanBrand,
      slug: brandSlug,
      isActive: true,
    },
  });

  const cleanCategory = categoryName.trim() || "Automotive Paints";
  const catMeta = ALL_PRODUCT_CATEGORIES.find(
    (c) => c.name.toLowerCase() === cleanCategory.toLowerCase()
  );
  const catSlug = catMeta?.slug || slugify(cleanCategory);
  const category = await prisma.category.upsert({
    where: { slug: catSlug },
    update: { name: catMeta?.name || cleanCategory, isActive: true },
    create: {
      name: catMeta?.name || cleanCategory,
      slug: catSlug,
      isActive: true,
    },
  });

  return { brand, category };
}

export async function listManagedProducts(options?: {
  includeInactive?: boolean;
  category?: string;
  categories?: string[];
  brandSlug?: string;
}): Promise<ManagedProduct[]> {
  await ensureSeededProducts();

  const where: Prisma.ProductWhereInput = {
    deletedAt: null,
    ...(options?.includeInactive ? {} : { isActive: true }),
    ...(options?.brandSlug
      ? { brand: { slug: options.brandSlug.toLowerCase() } }
      : {}),
    ...(options?.category
      ? { category: { name: { equals: options.category, mode: "insensitive" } } }
      : {}),
    ...(options?.categories && options.categories.length > 0
      ? {
          category: {
            OR: options.categories.map((c) => ({
              name: { equals: c, mode: "insensitive" },
            })),
          },
        }
      : {}),
  };

  const rows = await prisma.product.findMany({
    where,
    include: {
      brand: true,
      category: true,
      images: {
        include: { mediaAsset: true },
        orderBy: { sortOrder: "asc" },
      },
    },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });

  return rows.map(mapPrismaProduct);
}

export async function getManagedProductBySlug(
  slug: string
): Promise<ManagedProduct | null> {
  await ensureSeededProducts();
  const row = await prisma.product.findFirst({
    where: { slug, deletedAt: null, isActive: true },
    include: {
      brand: true,
      category: true,
      images: {
        include: { mediaAsset: true },
        orderBy: { sortOrder: "asc" },
      },
    },
  });
  return row ? mapPrismaProduct(row) : null;
}

export async function getManagedProductById(
  id: string
): Promise<ManagedProduct | null> {
  await ensureSeededProducts();
  const row = await prisma.product.findFirst({
    where: { id, deletedAt: null },
    include: {
      brand: true,
      category: true,
      images: {
        include: { mediaAsset: true },
        orderBy: { sortOrder: "asc" },
      },
    },
  });
  return row ? mapPrismaProduct(row) : null;
}

async function generateUniqueSlug(baseSlug: string, excludeId?: string): Promise<string> {
  let candidate = slugify(baseSlug);
  for (let i = 0; i < 20; i++) {
    const existing = await prisma.product.findFirst({
      where: {
        slug: candidate,
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
      select: { id: true },
    });
    if (!existing) return candidate;
    candidate = `${slugify(baseSlug)}-${i + 2}`;
  }
  return `${slugify(baseSlug)}-${crypto.randomBytes(3).toString("hex")}`;
}

export async function createManagedProduct(
  input: ProductUpsertInput
): Promise<ManagedProduct> {
  await ensureSeededProducts();
  const { brand, category } = await resolveBrandAndCategory(
    input.brand,
    input.category
  );

  const uniqueSlug = await generateUniqueSlug(input.slug || input.name);
  const skuValue = input.sku?.trim() || null;

  const created = await prisma.product.create({
    data: {
      name: input.name.trim(),
      slug: uniqueSlug,
      sku: skuValue,
      brandId: brand.id,
      categoryId: category.id,
      shortDescription: (input.shortDescription || input.description || "").slice(0, 500),
      description: input.description || input.shortDescription || "",
      features: {
        applications: input.applications || [],
        subCategory: input.subCategory?.trim() || category.name,
        subtitle: input.subtitle?.trim() || "",
        priorityBadge: input.priorityBadge?.trim() || "",
      },
      specifications: input.specs || {},
      stockStatus: input.stockStatus?.trim() || "In Stock",
      stockUnit: input.stockUnit?.trim() || "Unit",
      isFeatured: Boolean(input.isFeatured),
      isActive: input.isActive !== false,
      sortOrder: typeof input.sortOrder === "number" ? input.sortOrder : -1,
      ...(input.image
        ? {
            images: {
              create: {
                isPrimary: true,
                sortOrder: 0,
                altText: input.name.trim(),
                mediaAsset: {
                  create: {
                    fileName: input.image.split("/").pop() || `${uniqueSlug}.png`,
                    originalFileName: input.image.split("/").pop() || `${uniqueSlug}.png`,
                    fileType: "image/png",
                    fileSize: BigInt(0),
                    storageProvider:
                      input.storageProvider === "imagekit"
                        ? StorageProvider.IMAGEKIT
                        : StorageProvider.OTHER,
                    storageKey: input.imageFileId || input.image,
                    publicUrl: input.image,
                    altText: input.name.trim(),
                    isPublic: true,
                  },
                },
              },
            },
          }
        : {}),
    },
    include: {
      brand: true,
      category: true,
      images: {
        include: { mediaAsset: true },
        orderBy: { sortOrder: "asc" },
      },
    },
  });

  return mapPrismaProduct(created);
}

export async function updateManagedProduct(
  id: string,
  input: Partial<ProductUpsertInput>
): Promise<ManagedProduct | null> {
  await ensureSeededProducts();
  const existing = await prisma.product.findFirst({
    where: { id, deletedAt: null },
    include: {
      brand: true,
      category: true,
      images: { include: { mediaAsset: true } },
    },
  });
  if (!existing) return null;

  const existingMapped = mapPrismaProduct(existing);

  const nextBrandName = input.brand ?? existing.brand.name;
  const nextCategoryName = input.category ?? existing.category.name;
  const { brand, category } = await resolveBrandAndCategory(
    nextBrandName,
    nextCategoryName
  );

  const nextSlug =
    input.slug && input.slug.trim() !== existing.slug
      ? await generateUniqueSlug(input.slug, id)
      : existing.slug;

  const nextFeatures: StoredFeaturesJson = {
    applications:
      input.applications !== undefined
        ? input.applications
        : existingMapped.applications,
    subCategory:
      input.subCategory !== undefined
        ? input.subCategory.trim()
        : existingMapped.subCategory,
    subtitle:
      input.subtitle !== undefined
        ? input.subtitle.trim()
        : existingMapped.subtitle,
    priorityBadge:
      input.priorityBadge !== undefined
        ? input.priorityBadge.trim()
        : existingMapped.priorityBadge,
  };

  // Handle image replacement or removal
  if (input.removeImage || (input.image && input.image !== existingMapped.image)) {
    const oldImg = existing.images.find((img) => img.isPrimary) || existing.images[0];
    if (oldImg) {
      await removeStoredImage(
        existingMapped.image,
        existingMapped.imageFileId,
        existingMapped.storageProvider
      );
      await prisma.productImage.deleteMany({ where: { productId: id } });
    }
  }

  const nextSku =
    input.sku !== undefined ? input.sku.trim() || null : existing.sku;

  const updated = await prisma.product.update({
    where: { id },
    data: {
      name: input.name !== undefined ? input.name.trim() : existing.name,
      slug: nextSlug,
      sku: nextSku,
      brandId: brand.id,
      categoryId: category.id,
      shortDescription:
        input.shortDescription !== undefined
          ? input.shortDescription.slice(0, 500)
          : existing.shortDescription,
      description:
        input.description !== undefined
          ? input.description
          : existing.description,
      features: nextFeatures as Prisma.InputJsonValue,
      specifications:
        input.specs !== undefined
          ? (input.specs as Prisma.InputJsonValue)
          : (existing.specifications as Prisma.InputJsonValue) ?? {},
      stockStatus:
        input.stockStatus !== undefined
          ? input.stockStatus.trim()
          : existing.stockStatus,
      stockUnit:
        input.stockUnit !== undefined
          ? input.stockUnit.trim()
          : existing.stockUnit,
      isFeatured:
        input.isFeatured !== undefined ? input.isFeatured : existing.isFeatured,
      isActive:
        input.isActive !== undefined ? input.isActive : existing.isActive,
      sortOrder:
        input.sortOrder !== undefined ? input.sortOrder : existing.sortOrder,
      ...(input.image && !input.removeImage && input.image !== existingMapped.image
        ? {
            images: {
              create: {
                isPrimary: true,
                sortOrder: 0,
                altText: input.name?.trim() || existing.name,
                mediaAsset: {
                  create: {
                    fileName: input.image.split("/").pop() || `${nextSlug}.png`,
                    originalFileName:
                      input.image.split("/").pop() || `${nextSlug}.png`,
                    fileType: "image/png",
                    fileSize: BigInt(0),
                    storageProvider:
                      input.storageProvider === "imagekit"
                        ? StorageProvider.IMAGEKIT
                        : StorageProvider.OTHER,
                    storageKey: input.imageFileId || input.image,
                    publicUrl: input.image,
                    altText: input.name?.trim() || existing.name,
                    isPublic: true,
                  },
                },
              },
            },
          }
        : {}),
    },
    include: {
      brand: true,
      category: true,
      images: {
        include: { mediaAsset: true },
        orderBy: { sortOrder: "asc" },
      },
    },
  });

  return mapPrismaProduct(updated);
}

export async function deleteManagedProduct(id: string): Promise<boolean> {
  await ensureSeededProducts();
  const existing = await prisma.product.findFirst({
    where: { id, deletedAt: null },
    include: {
      brand: true,
      category: true,
      images: { include: { mediaAsset: true } },
    },
  });
  if (!existing) return false;

  const mapped = mapPrismaProduct(existing);
  await removeStoredImage(
    mapped.image,
    mapped.imageFileId,
    mapped.storageProvider
  );

  await prisma.product.delete({ where: { id } });
  return true;
}
