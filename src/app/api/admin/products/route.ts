import { getAdminSession } from "@/lib/admin-auth";
import {
  listManagedProducts,
  createManagedProduct,
} from "@/lib/product-store";
import { isImageKitConfigured, uploadGalleryImage } from "@/lib/imagekit";
import { apiSuccess, apiError } from "@/lib/api-response";

function isSafeImageUrl(value: string): boolean {
  if (value.startsWith("/")) return !value.startsWith("//");
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function parseApplications(raw: string): string[] {
  const trimmed = raw.trim();
  if (!trimmed) return [];
  if (trimmed.startsWith("[")) {
    try {
      const arr = JSON.parse(trimmed);
      if (Array.isArray(arr)) {
        return arr.map((x) => String(x).trim()).filter(Boolean);
      }
    } catch {
      // fall back to comma split
    }
  }
  return trimmed
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function parseSpecs(raw: string): Record<string, string> {
  const trimmed = raw.trim();
  if (!trimmed) return {};
  try {
    const parsed = JSON.parse(trimmed);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      const result: Record<string, string> = {};
      for (const [k, v] of Object.entries(parsed)) {
        const key = String(k).trim();
        const val = String(v ?? "").trim();
        if (key && val) result[key] = val;
      }
      return result;
    }
  } catch {
    // ignore invalid JSON
  }
  return {};
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return apiError("Unauthorized", "UNAUTHORIZED", undefined, 401);
  }

  try {
    const items = await listManagedProducts({ includeInactive: true });
    return apiSuccess(
      {
        items,
        imageKitConfigured: isImageKitConfigured(),
      },
      "Products fetched successfully."
    );
  } catch (err) {
    console.error("Failed to list admin products:", err);
    return apiError("Failed to fetch products.", "SERVER_ERROR", undefined, 500);
  }
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return apiError("Unauthorized", "UNAUTHORIZED", undefined, 401);
  }

  try {
    const formData = await request.formData();
    const name = String(formData.get("name") || "").trim();
    const slug = String(formData.get("slug") || "").trim();
    const sku = String(formData.get("sku") || "").trim();
    const brand = String(formData.get("brand") || "").trim();
    const category = String(formData.get("category") || "").trim();
    const subCategory = String(formData.get("subCategory") || "").trim();
    const subtitle = String(formData.get("subtitle") || "").trim();
    const priorityBadge = String(formData.get("priorityBadge") || "").trim();
    const shortDescription = String(formData.get("shortDescription") || "").trim();
    const description = String(formData.get("description") || "").trim();
    const applicationsRaw = String(formData.get("applications") || "");
    const specsRaw = String(formData.get("specs") || "");
    const stockStatus = String(formData.get("stockStatus") || "In Stock").trim();
    const stockUnit = String(formData.get("stockUnit") || "Unit").trim();
    const isFeatured = String(formData.get("isFeatured") || "false") === "true";
    const isActive = String(formData.get("isActive") || "true") !== "false";
    const imageUrlInput = String(formData.get("imageUrl") || "").trim();
    const fileEntry = formData.get("file");

    if (!name) {
      return apiError("Product name is required.", "VALIDATION_ERROR", undefined, 400);
    }
    if (!brand) {
      return apiError("Brand is required.", "VALIDATION_ERROR", undefined, 400);
    }
    if (!category) {
      return apiError("Category is required.", "VALIDATION_ERROR", undefined, 400);
    }

    let image = "";
    let imageFileId: string | null = null;
    let storageProvider: "imagekit" | "local" | "url" = "url";

    if (fileEntry instanceof File && fileEntry.size > 0) {
      const uploaded = await uploadGalleryImage(fileEntry);
      image = uploaded.url;
      imageFileId = uploaded.fileId;
      storageProvider = uploaded.storageProvider;
    } else if (imageUrlInput) {
      if (!isSafeImageUrl(imageUrlInput)) {
        return apiError(
          "Image URL must start with https://, http://, or /.",
          "VALIDATION_ERROR",
          undefined,
          400
        );
      }
      image = imageUrlInput;
      storageProvider = imageUrlInput.includes("ik.imagekit.io")
        ? "imagekit"
        : imageUrlInput.startsWith("/")
        ? "local"
        : "url";
    }

    const created = await createManagedProduct({
      name,
      slug: slug || undefined,
      sku: sku || undefined,
      brand,
      category,
      subCategory: subCategory || undefined,
      subtitle: subtitle || undefined,
      priorityBadge: priorityBadge || undefined,
      shortDescription: shortDescription || description,
      description: description || shortDescription,
      applications: parseApplications(applicationsRaw),
      specs: parseSpecs(specsRaw),
      stockStatus,
      stockUnit,
      isFeatured,
      isActive,
      image: image || undefined,
      imageFileId,
      storageProvider,
    });

    return apiSuccess(created, "Product created successfully.", undefined, 201);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to create product.";
    console.error("Failed to create product:", err);
    return apiError(message, "SERVER_ERROR", undefined, 500);
  }
}
