import { getAdminSession } from "@/lib/admin-auth";
import {
  getGalleryItemById,
  updateGalleryItem,
  deleteGalleryItem,
} from "@/lib/admin-store";
import { uploadGalleryImage, removeStoredImage } from "@/lib/imagekit";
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

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PUT(request: Request, context: RouteContext) {
  const session = await getAdminSession();
  if (!session) {
    return apiError("Unauthorized", "UNAUTHORIZED", undefined, 401);
  }

  try {
    const { id } = await context.params;
    const existing = await getGalleryItemById(id);
    if (!existing) {
      return apiError("Gallery item not found.", "NOT_FOUND", undefined, 404);
    }

    const formData = await request.formData();
    const titleRaw = formData.get("title");
    const descriptionRaw = formData.get("description");
    const categoryRaw = formData.get("category");
    const brandRaw = formData.get("brand");
    const removeImage = String(formData.get("removeImage") || "") === "true";
    const imageUrlInput = String(formData.get("imageUrl") || "").trim();
    const fileEntry = formData.get("file");

    const patch: {
      title?: string;
      description?: string;
      category?: string;
      brand?: string;
      imageUrl?: string;
      fileId?: string | null;
      storageProvider?: "imagekit" | "local" | "url";
    } = {};

    if (typeof titleRaw === "string" && titleRaw.trim()) {
      patch.title = titleRaw.trim().slice(0, 200);
    }
    if (typeof descriptionRaw === "string") {
      patch.description = descriptionRaw.trim().slice(0, 2000);
    }
    if (typeof categoryRaw === "string" && categoryRaw.trim()) {
      patch.category = categoryRaw.trim().slice(0, 100);
    }
    if (typeof brandRaw === "string") {
      patch.brand = brandRaw.trim().slice(0, 100);
    }

    if (fileEntry instanceof File && fileEntry.size > 0) {
      const uploaded = await uploadGalleryImage(fileEntry);
      if (existing.imageUrl) {
        await removeStoredImage(
          existing.imageUrl,
          existing.fileId,
          existing.storageProvider
        );
      }
      patch.imageUrl = uploaded.url;
      patch.fileId = uploaded.fileId;
      patch.storageProvider = uploaded.storageProvider;
    } else if (removeImage) {
      if (existing.imageUrl) {
        await removeStoredImage(
          existing.imageUrl,
          existing.fileId,
          existing.storageProvider
        );
      }
      patch.imageUrl = "";
      patch.fileId = null;
      patch.storageProvider = "url";
    } else if (imageUrlInput && imageUrlInput !== existing.imageUrl) {
      if (!isSafeImageUrl(imageUrlInput)) {
        return apiError(
          "Image URL must start with https://, http://, or /.",
          "VALIDATION_ERROR",
          undefined,
          400
        );
      }
      if (existing.imageUrl) {
        await removeStoredImage(
          existing.imageUrl,
          existing.fileId,
          existing.storageProvider
        );
      }
      patch.imageUrl = imageUrlInput;
      patch.fileId = null;
      patch.storageProvider = imageUrlInput.includes("ik.imagekit.io")
        ? "imagekit"
        : "url";
    }

    const updated = await updateGalleryItem(id, patch);
    if (!updated) {
      return apiError("Gallery item not found.", "NOT_FOUND", undefined, 404);
    }

    return apiSuccess(updated, "Gallery item updated successfully.");
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to update gallery item.";
    console.error("Failed to update gallery item:", err);
    return apiError(message, "SERVER_ERROR", undefined, 500);
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const session = await getAdminSession();
  if (!session) {
    return apiError("Unauthorized", "UNAUTHORIZED", undefined, 401);
  }

  try {
    const { id } = await context.params;
    const removed = await deleteGalleryItem(id);
    if (!removed) {
      return apiError("Gallery item not found.", "NOT_FOUND", undefined, 404);
    }

    if (removed.imageUrl) {
      await removeStoredImage(
        removed.imageUrl,
        removed.fileId,
        removed.storageProvider
      );
    }

    return apiSuccess({ id }, "Gallery item deleted successfully.");
  } catch (err) {
    console.error("Failed to delete gallery item:", err);
    return apiError("Failed to delete gallery item.", "SERVER_ERROR", undefined, 500);
  }
}
