import { getAdminSession } from "@/lib/admin-auth";
import {
  getManagedProductById,
  updateManagedProduct,
  deleteManagedProduct,
} from "@/lib/product-store";
import { uploadGalleryImage } from "@/lib/imagekit";
import { apiSuccess, apiError } from "@/lib/api-response";

interface RouteContext {
  params: Promise<{ id: string }>;
}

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
      // ignore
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
    // ignore
  }
  return {};
}

async function handleUpdate(request: Request, { params }: RouteContext) {
  const session = await getAdminSession();
  if (!session) {
    return apiError("Unauthorized", "UNAUTHORIZED", undefined, 401);
  }

  try {
    const { id } = await params;
    const existing = await getManagedProductById(id);
    if (!existing) {
      return apiError("Product not found.", "NOT_FOUND", undefined, 404);
    }

    const formData = await request.formData();
    const name = formData.has("name")
      ? String(formData.get("name") || "").trim()
      : existing.name;
    if (!name) {
      return apiError("Product name is required.", "VALIDATION_ERROR", undefined, 400);
    }

    const slug = formData.has("slug")
      ? String(formData.get("slug") || "").trim()
      : existing.slug;
    const sku = formData.has("sku")
      ? String(formData.get("sku") || "").trim()
      : existing.sku;
    const brand = formData.has("brand")
      ? String(formData.get("brand") || "").trim()
      : existing.brand;
    const category = formData.has("category")
      ? String(formData.get("category") || "").trim()
      : existing.category;
    const subCategory = formData.has("subCategory")
      ? String(formData.get("subCategory") || "").trim()
      : existing.subCategory;
    const subtitle = formData.has("subtitle")
      ? String(formData.get("subtitle") || "").trim()
      : existing.subtitle;
    const priorityBadge = formData.has("priorityBadge")
      ? String(formData.get("priorityBadge") || "").trim()
      : existing.priorityBadge;
    const shortDescription = formData.has("shortDescription")
      ? String(formData.get("shortDescription") || "").trim()
      : existing.shortDescription;
    const description = formData.has("description")
      ? String(formData.get("description") || "").trim()
      : existing.description;
    const applications = formData.has("applications")
      ? parseApplications(String(formData.get("applications") || ""))
      : existing.applications;
    const specs = formData.has("specs")
      ? parseSpecs(String(formData.get("specs") || ""))
      : existing.specs;
    const stockStatus = formData.has("stockStatus")
      ? String(formData.get("stockStatus") || "In Stock").trim()
      : existing.stockStatus;
    const stockUnit = formData.has("stockUnit")
      ? String(formData.get("stockUnit") || "Unit").trim()
      : existing.stockUnit;
    const isFeatured = formData.has("isFeatured")
      ? String(formData.get("isFeatured")) === "true"
      : Boolean(existing.isFeatured);
    const isActive = formData.has("isActive")
      ? String(formData.get("isActive")) !== "false"
      : existing.isActive;

    const removeImage = String(formData.get("removeImage") || "") === "true";
    const imageUrlInput = formData.has("imageUrl")
      ? String(formData.get("imageUrl") || "").trim()
      : null;
    const fileEntry = formData.get("file");

    let image: string | undefined;
    let imageFileId: string | null | undefined;
    let storageProvider: "imagekit" | "local" | "url" | undefined;

    if (fileEntry instanceof File && fileEntry.size > 0) {
      const uploaded = await uploadGalleryImage(fileEntry);
      image = uploaded.url;
      imageFileId = uploaded.fileId;
      storageProvider = uploaded.storageProvider;
    } else if (!removeImage && imageUrlInput !== null && imageUrlInput !== existing.image) {
      if (imageUrlInput) {
        if (!isSafeImageUrl(imageUrlInput)) {
          return apiError(
            "Image URL must start with https://, http://, or /.",
            "VALIDATION_ERROR",
            undefined,
            400
          );
        }
        image = imageUrlInput;
        imageFileId = null;
        storageProvider = imageUrlInput.includes("ik.imagekit.io")
          ? "imagekit"
          : imageUrlInput.startsWith("/")
          ? "local"
          : "url";
      }
    }

    const updated = await updateManagedProduct(id, {
      name,
      slug,
      sku,
      brand,
      category,
      subCategory,
      subtitle,
      priorityBadge,
      shortDescription,
      description,
      applications,
      specs,
      stockStatus,
      stockUnit,
      isFeatured,
      isActive,
      removeImage,
      image,
      imageFileId,
      storageProvider,
    });

    if (!updated) {
      return apiError("Product not found.", "NOT_FOUND", undefined, 404);
    }

    return apiSuccess(updated, "Product updated successfully.");
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to update product.";
    console.error("Failed to update product:", err);
    return apiError(message, "SERVER_ERROR", undefined, 500);
  }
}

export async function PUT(request: Request, context: RouteContext) {
  return handleUpdate(request, context);
}

export async function PATCH(request: Request, context: RouteContext) {
  return handleUpdate(request, context);
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  const session = await getAdminSession();
  if (!session) {
    return apiError("Unauthorized", "UNAUTHORIZED", undefined, 401);
  }

  try {
    const { id } = await params;
    const deleted = await deleteManagedProduct(id);
    if (!deleted) {
      return apiError("Product not found.", "NOT_FOUND", undefined, 404);
    }
    return apiSuccess({ id }, "Product deleted successfully.");
  } catch (err) {
    console.error("Failed to delete product:", err);
    return apiError("Failed to delete product.", "SERVER_ERROR", undefined, 500);
  }
}
