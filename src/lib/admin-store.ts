import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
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

const DATA_DIR = path.join(process.cwd(), "data");
const ENQUIRIES_FILE = path.join(DATA_DIR, "enquiries.json");
const GALLERY_FILE = path.join(DATA_DIR, "gallery.json");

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

function buildDefaultGalleryItems(): AdminGalleryItem[] {
  const now = new Date().toISOString();
  return DEFAULT_GALLERY_PRODUCT_IDS.map((id) =>
    INITIAL_PRODUCTS.find((p) => p.id === id)
  )
    .filter((p): p is (typeof INITIAL_PRODUCTS)[number] => Boolean(p))
    .map((p) => ({
      id: `seed-${p.id}`,
      title: p.name,
      description: p.shortDescription,
      category: p.category,
      brand: p.brand,
      imageUrl: p.image,
      fileId: null,
      storageProvider: "local" as const,
      productSlug: p.slug,
      createdAt: now,
      updatedAt: now,
    }));
}

async function ensureDataDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function writeJsonAtomic(filePath: string, data: unknown): Promise<void> {
  await ensureDataDir();
  const tempPath = `${filePath}.${crypto.randomBytes(6).toString("hex")}.tmp`;
  await fs.writeFile(tempPath, JSON.stringify(data, null, 2), "utf8");
  await fs.rename(tempPath, filePath);
}

async function readJsonFile<T>(filePath: string, fallback: () => T): Promise<T> {
  try {
    const raw = await fs.readFile(filePath, "utf8");
    return JSON.parse(raw) as T;
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code === "ENOENT") {
      const initial = fallback();
      await writeJsonAtomic(filePath, initial);
      return initial;
    }
    throw err;
  }
}

// ---------- ENQUIRIES ----------

export async function listEnquiries(): Promise<EnquiryRecord[]> {
  const items = await readJsonFile<EnquiryRecord[]>(ENQUIRIES_FILE, () => []);
  return items.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function createEnquiry(
  input: Omit<EnquiryRecord, "id" | "status" | "internalNotes" | "createdAt" | "updatedAt">
): Promise<EnquiryRecord> {
  const items = await readJsonFile<EnquiryRecord[]>(ENQUIRIES_FILE, () => []);
  const now = new Date().toISOString();
  const record: EnquiryRecord = {
    ...input,
    id: crypto.randomUUID(),
    status: "NEW",
    internalNotes: "",
    createdAt: now,
    updatedAt: now,
  };
  items.unshift(record);
  await writeJsonAtomic(ENQUIRIES_FILE, items);
  return record;
}

export async function updateEnquiry(
  id: string,
  patch: { status?: EnquiryStatus; internalNotes?: string }
): Promise<EnquiryRecord | null> {
  const items = await readJsonFile<EnquiryRecord[]>(ENQUIRIES_FILE, () => []);
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return null;

  const updated: EnquiryRecord = {
    ...items[index],
    ...(patch.status !== undefined ? { status: patch.status } : {}),
    ...(patch.internalNotes !== undefined
      ? { internalNotes: patch.internalNotes }
      : {}),
    updatedAt: new Date().toISOString(),
  };
  items[index] = updated;
  await writeJsonAtomic(ENQUIRIES_FILE, items);
  return updated;
}

export async function deleteEnquiry(id: string): Promise<boolean> {
  const items = await readJsonFile<EnquiryRecord[]>(ENQUIRIES_FILE, () => []);
  const next = items.filter((item) => item.id !== id);
  if (next.length === items.length) return false;
  await writeJsonAtomic(ENQUIRIES_FILE, next);
  return true;
}

// ---------- GALLERY ITEMS ----------

export async function listGalleryItems(): Promise<AdminGalleryItem[]> {
  return readJsonFile<AdminGalleryItem[]>(GALLERY_FILE, buildDefaultGalleryItems);
}

export async function getGalleryItemById(
  id: string
): Promise<AdminGalleryItem | null> {
  const items = await listGalleryItems();
  return items.find((item) => item.id === id) ?? null;
}

export async function createGalleryItem(
  input: Omit<AdminGalleryItem, "id" | "createdAt" | "updatedAt">
): Promise<AdminGalleryItem> {
  const items = await listGalleryItems();
  const now = new Date().toISOString();
  const record: AdminGalleryItem = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
  };
  items.unshift(record);
  await writeJsonAtomic(GALLERY_FILE, items);
  return record;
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
  const items = await listGalleryItems();
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return null;

  const updated: AdminGalleryItem = {
    ...items[index],
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  items[index] = updated;
  await writeJsonAtomic(GALLERY_FILE, items);
  return updated;
}

export async function deleteGalleryItem(id: string): Promise<AdminGalleryItem | null> {
  const items = await listGalleryItems();
  const target = items.find((item) => item.id === id);
  if (!target) return null;
  const next = items.filter((item) => item.id !== id);
  await writeJsonAtomic(GALLERY_FILE, next);
  return target;
}
