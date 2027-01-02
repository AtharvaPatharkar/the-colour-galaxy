import {
  EnquiryStatus as PrismaEnquiryStatus,
  EnquiryType,
  Prisma,
  StorageProvider,
} from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { INITIAL_PRODUCTS } from "@/data/catalogue";

export type EnquirySource = "quote" | "contact" | "colour-matching";

export type EnquiryStatus =
  | "NEW"
  | "CONTACTED"
  | "IN_PROGRESS"
  | "CONVERTED"
  | "REJECTED";

export interface EnquiryRecord {
  id: string;
  source: EnquirySource;
  name: string;
  mobile: string;
  email: string;
  company: string;
  city: string;
  category: string;
  product: string;
  subject: string;
  message: string;
  isBulk: boolean;
  vehicle: string;
  shadeCode: string;
  quantity: string;
  status: EnquiryStatus;
  internalNotes: string;
  createdAt: string;
  updatedAt: string;
}

export type GalleryStorageProvider = "imagekit" | "local" | "url";

export interface AdminGalleryItem {
  id: string;
  title: string;
  description: string;
  category: string;
  brand: string;
  imageUrl: string;
  fileId: string | null;
  storageProvider: GalleryStorageProvider;
  productSlug: string | null;
  createdAt: string;
  updatedAt: string;
}

const DEFAULT_GALLERY_PRODUCT_IDS = [
  "p-08",
  "p-12",
  "p-13",
  "p-22",
  "p-03",
  "p-04",
  "p-05",
  "p-01",
  "p-06",
];

function mapSourceToEnquiryType(source: EnquirySource): EnquiryType {
  if (source === "contact") return EnquiryType.CONTACT;
  if (source === "colour-matching") return EnquiryType.COLOUR_MATCHING;
  return EnquiryType.QUOTE;
}

function mapEnquiryTypeToSource(
  type: EnquiryType,
  rawSource: string
): EnquirySource {
  if (
    rawSource === "quote" ||
    rawSource === "contact" ||
    rawSource === "colour-matching"
  ) {
    return rawSource;
  }
  if (type === EnquiryType.CONTACT) return "contact";
  if (type === EnquiryType.COLOUR_MATCHING) return "colour-matching";
  return "quote";
}

interface EnquiryItemMeta {
  category?: string;
  isBulk?: boolean;
  vehicle?: string;
  shadeCode?: string;
  quantity?: string;
}

function parseItemMeta(raw: string | null | undefined): EnquiryItemMeta {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") return parsed as EnquiryItemMeta;
  } catch {
    // ignore non-JSON notes
  }
  return {};
}

type PrismaEnquiryWithRelations = Prisma.EnquiryGetPayload<{
  include: { customer: true; items: true };
}>;

function mapPrismaEnquiry(row: PrismaEnquiryWithRelations): EnquiryRecord {
  const firstItem = row.items[0];
  const meta = parseItemMeta(firstItem?.notes);

  return {
    id: row.id,
    source: mapEnquiryTypeToSource(row.enquiryType, row.source),
    name: row.customer.name,
    mobile: row.customer.mobile,
    email: row.customer.email || "",
    company: row.customer.companyName || "",
    city: row.customer.city || "",
    category: meta.category || "",
    product: firstItem?.productNameSnapshot || "",
    subject: row.subject || "",
    message: row.message || "",
    isBulk: Boolean(meta.isBulk),
    vehicle: meta.vehicle || "",
    shadeCode: meta.shadeCode || "",
    quantity: meta.quantity || "",
    status: row.status as EnquiryStatus,
    internalNotes: row.internalNotes || "",
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

// ---------- ENQUIRIES (POSTGRESQL) ----------

export async function listEnquiries(): Promise<EnquiryRecord[]> {
  const rows = await prisma.enquiry.findMany({
    include: { customer: true, items: true },
    orderBy: { createdAt: "desc" },
  });
  return rows.map(mapPrismaEnquiry);
}

export async function createEnquiry(
  input: Omit<
    EnquiryRecord,
    "id" | "status" | "internalNotes" | "createdAt" | "updatedAt"
  >
): Promise<EnquiryRecord> {
  let customer = await prisma.customer.findFirst({
    where: { mobile: input.mobile },
  });

  if (customer) {
    customer = await prisma.customer.update({
      where: { id: customer.id },
      data: {
        name: input.name,
        email: input.email || customer.email,
        companyName: input.company || customer.companyName,
        city: input.city || customer.city,
      },
    });
  } else {
    customer = await prisma.customer.create({
      data: {
        name: input.name.slice(0, 150),
        mobile: input.mobile.slice(0, 20),
        email: input.email ? input.email.slice(0, 255) : null,
        companyName: input.company ? input.company.slice(0, 180) : null,
        city: input.city ? input.city.slice(0, 100) : null,
      },
    });
  }

  const meta: EnquiryItemMeta = {
    category: input.category,
    isBulk: input.isBulk,
    vehicle: input.vehicle,
    shadeCode: input.shadeCode,
    quantity: input.quantity,
  };

  const created = await prisma.enquiry.create({
    data: {
      customerId: customer.id,
      enquiryType: mapSourceToEnquiryType(input.source),
      subject: input.subject ? input.subject.slice(0, 200) : null,
      message: input.message || null,
      source: input.source,
      status: PrismaEnquiryStatus.NEW,
      internalNotes: "",
      items: {
        create: {
          productNameSnapshot: (input.product || input.category || "General").slice(
            0,
            200
          ),
          notes: JSON.stringify(meta),
        },
      },
    },
    include: { customer: true, items: true },
  });

  return mapPrismaEnquiry(created);
}

export async function updateEnquiry(
  id: string,
  patch: { status?: EnquiryStatus; internalNotes?: string }
): Promise<EnquiryRecord | null> {
  const existing = await prisma.enquiry.findUnique({ where: { id } });
  if (!existing) return null;

  const updated = await prisma.enquiry.update({
    where: { id },
    data: {
      ...(patch.status !== undefined
        ? { status: patch.status as PrismaEnquiryStatus }
        : {}),
      ...(patch.internalNotes !== undefined
        ? { internalNotes: patch.internalNotes }
        : {}),
      ...(patch.status === "CONTACTED" && !existing.contactedAt
        ? { contactedAt: new Date() }
        : {}),
      ...(patch.status === "CONVERTED" && !existing.convertedAt
        ? { convertedAt: new Date() }
        : {}),
    },
    include: { customer: true, items: true },
  });

  return mapPrismaEnquiry(updated);
}

export async function deleteEnquiry(id: string): Promise<boolean> {
  const existing = await prisma.enquiry.findUnique({ where: { id } });
  if (!existing) return false;
  await prisma.enquiry.delete({ where: { id } });
  return true;
}

// ---------- GALLERY ITEMS (POSTGRESQL) ----------

interface GalleryMeta {
  brand?: string;
  productSlug?: string | null;
}

function parseGalleryMeta(raw: string | null | undefined): GalleryMeta {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") return parsed as GalleryMeta;
  } catch {
    // ignore
  }
  return {};
}

type PrismaGalleryWithMedia = Prisma.GalleryItemGetPayload<{
  include: { mediaAsset: true };
}>;

function mapPrismaGalleryItem(row: PrismaGalleryWithMedia): AdminGalleryItem {
  const meta = parseGalleryMeta(row.altText);
  const imageUrl = row.mediaAsset.publicUrl || "";
  let storageProvider: GalleryStorageProvider = "url";
  if (row.mediaAsset.storageProvider === StorageProvider.IMAGEKIT) {
    storageProvider = "imagekit";
  } else if (imageUrl.startsWith("/uploads/") || imageUrl.startsWith("/assets/")) {
    storageProvider = "local";
  }

  return {
    id: row.id,
    title: row.title || "",
    description: row.description || "",
    category: row.category || "Products",
    brand: meta.brand || "",
    imageUrl,
    fileId:
      row.mediaAsset.storageProvider === StorageProvider.IMAGEKIT
        ? row.mediaAsset.storageKey
        : null,
    storageProvider,
    productSlug: meta.productSlug ?? null,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

const globalForGallerySeed = globalThis as unknown as {
  tcgGallerySeedPromise?: Promise<void>;
};

async function seedDefaultGallery(): Promise<void> {
  const count = await prisma.galleryItem.count();
  if (count > 0) return;

  const products = DEFAULT_GALLERY_PRODUCT_IDS.map((id) =>
    INITIAL_PRODUCTS.find((p) => p.id === id)
  ).filter((p): p is (typeof INITIAL_PRODUCTS)[number] => Boolean(p));

  for (let i = 0; i < products.length; i++) {
    const p = products[i];
    await prisma.galleryItem.create({
      data: {
        title: p.name,
        description: p.shortDescription,
        category: p.category,
        altText: JSON.stringify({ brand: p.brand, productSlug: p.slug }),
        sortOrder: i,
        isActive: true,
        mediaAsset: {
          create: {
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
        },
      },
    });
  }
}

async function ensureSeededGallery(): Promise<void> {
  if (!globalForGallerySeed.tcgGallerySeedPromise) {
    globalForGallerySeed.tcgGallerySeedPromise = seedDefaultGallery().catch(
      (err) => {
        globalForGallerySeed.tcgGallerySeedPromise = undefined;
        throw err;
      }
    );
  }
  await globalForGallerySeed.tcgGallerySeedPromise;
}

export async function listGalleryItems(): Promise<AdminGalleryItem[]> {
  await ensureSeededGallery();
  const rows = await prisma.galleryItem.findMany({
    where: { isActive: true },
    include: { mediaAsset: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return rows.map(mapPrismaGalleryItem);
}

export async function getGalleryItemById(
  id: string
): Promise<AdminGalleryItem | null> {
  await ensureSeededGallery();
  const row = await prisma.galleryItem.findUnique({
    where: { id },
    include: { mediaAsset: true },
  });
  return row ? mapPrismaGalleryItem(row) : null;
}

export async function createGalleryItem(
  input: Omit<AdminGalleryItem, "id" | "createdAt" | "updatedAt">
): Promise<AdminGalleryItem> {
  await ensureSeededGallery();
  const created = await prisma.galleryItem.create({
    data: {
      title: input.title.slice(0, 200),
      description: input.description,
      category: input.category.slice(0, 100) || "Products",
      altText: JSON.stringify({
        brand: input.brand,
        productSlug: input.productSlug,
      }),
      sortOrder: -1,
      isActive: true,
      mediaAsset: {
        create: {
          fileName: input.imageUrl.split("/").pop() || "gallery-image.png",
          originalFileName: input.imageUrl.split("/").pop() || "gallery-image.png",
          fileType: "image/png",
          fileSize: BigInt(0),
          storageProvider:
            input.storageProvider === "imagekit"
              ? StorageProvider.IMAGEKIT
              : StorageProvider.OTHER,
          storageKey: input.fileId || input.imageUrl,
          publicUrl: input.imageUrl,
          altText: input.title.slice(0, 255),
          isPublic: true,
        },
      },
    },
    include: { mediaAsset: true },
  });

  return mapPrismaGalleryItem(created);
}

export async function updateGalleryItem(
  id: string,
  patch: Partial<
    Pick<
      AdminGalleryItem,
      | "title"
      | "description"
      | "category"
      | "brand"
      | "imageUrl"
      | "fileId"
      | "storageProvider"
      | "productSlug"
    >
  >
): Promise<AdminGalleryItem | null> {
  await ensureSeededGallery();
  const existing = await prisma.galleryItem.findUnique({
    where: { id },
    include: { mediaAsset: true },
  });
  if (!existing) return null;

  const existingMapped = mapPrismaGalleryItem(existing);

  if (
    patch.imageUrl !== undefined ||
    patch.fileId !== undefined ||
    patch.storageProvider !== undefined
  ) {
    const nextUrl = patch.imageUrl ?? existingMapped.imageUrl;
    const nextProvider = patch.storageProvider ?? existingMapped.storageProvider;
    const nextFileId =
      patch.fileId !== undefined ? patch.fileId : existingMapped.fileId;

    await prisma.mediaAsset.update({
      where: { id: existing.mediaAssetId },
      data: {
        publicUrl: nextUrl,
        storageKey: nextFileId || nextUrl,
        storageProvider:
          nextProvider === "imagekit"
            ? StorageProvider.IMAGEKIT
            : StorageProvider.OTHER,
        fileName: nextUrl ? nextUrl.split("/").pop() || "image.png" : "removed",
      },
    });
  }

  const nextMeta: GalleryMeta = {
    brand: patch.brand !== undefined ? patch.brand : existingMapped.brand,
    productSlug:
      patch.productSlug !== undefined
        ? patch.productSlug
        : existingMapped.productSlug,
  };

  const updated = await prisma.galleryItem.update({
    where: { id },
    data: {
      ...(patch.title !== undefined ? { title: patch.title.slice(0, 200) } : {}),
      ...(patch.description !== undefined
        ? { description: patch.description }
        : {}),
      ...(patch.category !== undefined
        ? { category: patch.category.slice(0, 100) }
        : {}),
      altText: JSON.stringify(nextMeta),
    },
    include: { mediaAsset: true },
  });

  return mapPrismaGalleryItem(updated);
}

export async function deleteGalleryItem(
  id: string
): Promise<AdminGalleryItem | null> {
  await ensureSeededGallery();
  const existing = await prisma.galleryItem.findUnique({
    where: { id },
    include: { mediaAsset: true },
  });
  if (!existing) return null;
  const mapped = mapPrismaGalleryItem(existing);
  await prisma.galleryItem.delete({ where: { id } });
  return mapped;
}
