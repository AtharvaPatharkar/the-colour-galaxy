import { getAdminSession } from "@/lib/admin-auth";
import {
  getManagedBlogById,
  updateManagedBlog,
  deleteManagedBlog,
  BlogStatus,
} from "@/lib/blog-store";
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

async function handleUpdate(request: Request, { params }: RouteContext) {
  const session = await getAdminSession();
  if (!session) {
    return apiError("Unauthorized", "UNAUTHORIZED", undefined, 401);
  }

  try {
    const { id } = await params;
    const existing = await getManagedBlogById(id);
    if (!existing) {
      return apiError("Blog post not found.", "NOT_FOUND", undefined, 404);
    }

    const formData = await request.formData();
    const title = formData.has("title")
      ? String(formData.get("title") || "").trim()
      : existing.title;
    if (!title) {
      return apiError("Blog title is required.", "VALIDATION_ERROR", undefined, 400);
    }

    const slug = formData.has("slug")
      ? String(formData.get("slug") || "").trim()
      : existing.slug;
    const category = formData.has("category")
      ? String(formData.get("category") || "").trim()
      : existing.category;
    const author = formData.has("author")
      ? String(formData.get("author") || "").trim()
      : existing.author;
    const readTime = formData.has("readTime")
      ? String(formData.get("readTime") || "").trim()
      : existing.readTime;
    const excerpt = formData.has("excerpt")
      ? String(formData.get("excerpt") || "").trim()
      : existing.excerpt;
    const content = formData.has("content")
      ? String(formData.get("content") || "").trim()
      : existing.content;
    const rawStatus = formData.has("status")
      ? String(formData.get("status") || "").toUpperCase()
      : existing.status;
    const status: BlogStatus =
      rawStatus === "DRAFT" || rawStatus === "ARCHIVED" || rawStatus === "PUBLISHED"
        ? (rawStatus as BlogStatus)
        : existing.status;

    const removeImage = String(formData.get("removeImage") || "") === "true";
    const imageUrlInput = formData.has("imageUrl")
      ? String(formData.get("imageUrl") || "").trim()
      : null;
    const fileEntry = formData.get("file");

    let imageUrl: string | undefined;
    let imageFileId: string | null | undefined;
    let storageProvider: "imagekit" | "local" | "url" | undefined;

    if (fileEntry instanceof File && fileEntry.size > 0) {
      const uploaded = await uploadGalleryImage(fileEntry);
      imageUrl = uploaded.url;
      imageFileId = uploaded.fileId;
      storageProvider = uploaded.storageProvider;
    } else if (
      !removeImage &&
      imageUrlInput !== null &&
      imageUrlInput !== existing.imageUrl
    ) {
      if (imageUrlInput) {
        if (!isSafeImageUrl(imageUrlInput)) {
          return apiError(
            "Image URL must start with https://, http://, or /.",
            "VALIDATION_ERROR",
            undefined,
            400
          );
        }
        imageUrl = imageUrlInput;
        imageFileId = null;
        storageProvider = imageUrlInput.includes("ik.imagekit.io")
          ? "imagekit"
          : imageUrlInput.startsWith("/")
          ? "local"
          : "url";
      }
    }

    const updated = await updateManagedBlog(id, {
      title,
      slug,
      category,
      author,
      readTime,
      excerpt,
      content,
      status,
      removeImage,
      imageUrl,
      imageFileId,
      storageProvider,
    });

    if (!updated) {
      return apiError("Blog post not found.", "NOT_FOUND", undefined, 404);
    }

    return apiSuccess(updated, "Blog post updated successfully.");
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to update blog post.";
    console.error("Failed to update blog:", err);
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
    const deleted = await deleteManagedBlog(id);
    if (!deleted) {
      return apiError("Blog post not found.", "NOT_FOUND", undefined, 404);
    }
    return apiSuccess({ id }, "Blog post deleted successfully.");
  } catch (err) {
    console.error("Failed to delete blog:", err);
    return apiError("Failed to delete blog post.", "SERVER_ERROR", undefined, 500);
  }
}
