import { getAdminSession } from "@/lib/admin-auth";
import { listGalleryItems, createGalleryItem } from "@/lib/admin-store";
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

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return apiError("Unauthorized", "UNAUTHORIZED", undefined, 401);
  }

  try {
    const items = await listGalleryItems();
    return apiSuccess(
      {
        items,
        imageKitConfigured: isImageKitConfigured(),
      },
      "Gallery items fetched successfully."
    );
  } catch (err) {
    console.error("Failed to list gallery items:", err);
    return apiError("Failed to fetch gallery items.", "SERVER_ERROR", undefined, 500);
  }
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return apiError("Unauthorized", "UNAUTHORIZED", undefined, 401);
  }

  try {
    const formData = await request.formData();
    const title = String(formData.get("title") || "").trim();
    const description = String(formData.get("description") || "").trim();
    const category = String(formData.get("category") || "Products").trim();
    const brand = String(formData.get("brand") || "").trim();
    const imageUrlInput = String(formData.get("imageUrl") || "").trim();
    const fileEntry = formData.get("file");

    if (!title) {
      return apiError("Title is required.", "VALIDATION_ERROR", undefined, 400);
    }

    let imageUrl = "";
    let fileId: string | null = null;
    let storageProvider: "imagekit" | "local" | "url" = "url";

    if (fileEntry instanceof File && fileEntry.size > 0) {
      const uploaded = await uploadGalleryImage(fileEntry);
      imageUrl = uploaded.url;
      fileId = uploaded.fileId;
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
      imageUrl = imageUrlInput;
      storageProvider = imageUrlInput.includes("ik.imagekit.io")
        ? "imagekit"
        : "url";
    } else {
      return apiError(
        "Please upload an image file or provide an image URL.",
        "VALIDATION_ERROR",
        undefined,
        400
      );
    }

    const created = await createGalleryItem({
      title: title.slice(0, 200),
      description: description.slice(0, 2000),
      category: category.slice(0, 100) || "Products",
      brand: brand.slice(0, 100),
      imageUrl,
      fileId,
      storageProvider,
      productSlug: null,
    });

    return apiSuccess(created, "Image added successfully.", undefined, 201);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to add gallery image.";
    console.error("Failed to create gallery item:", err);
    return apiError(message, "SERVER_ERROR", undefined, 500);
  }
}
