import { getAdminSession } from "@/lib/admin-auth";
import {
  listManagedBlogs,
  createManagedBlog,
  BlogStatus,
} from "@/lib/blog-store";
import { uploadGalleryImage } from "@/lib/imagekit";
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
    const items = await listManagedBlogs({ includeDrafts: true });
    return apiSuccess(items, "Blogs fetched successfully.");
  } catch (err) {
    console.error("Failed to list admin blogs:", err);
    return apiError("Failed to fetch blogs.", "SERVER_ERROR", undefined, 500);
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
    const slug = String(formData.get("slug") || "").trim();
    const category = String(formData.get("category") || "Automotive Refinish").trim();
    const author = String(formData.get("author") || "Technical Team").trim();
    const readTime = String(formData.get("readTime") || "5 min read").trim();
    const excerpt = String(formData.get("excerpt") || "").trim();
    const content = String(formData.get("content") || "").trim();
    const rawStatus = String(formData.get("status") || "PUBLISHED").toUpperCase();
    const status: BlogStatus =
      rawStatus === "DRAFT" || rawStatus === "ARCHIVED"
        ? rawStatus
        : "PUBLISHED";

    const imageUrlInput = String(formData.get("imageUrl") || "").trim();
    const fileEntry = formData.get("file");

    if (!title) {
      return apiError("Blog title is required.", "VALIDATION_ERROR", undefined, 400);
    }

    let imageUrl = "";
    let imageFileId: string | null = null;
    let storageProvider: "imagekit" | "local" | "url" = "url";

    if (fileEntry instanceof File && fileEntry.size > 0) {
      const uploaded = await uploadGalleryImage(fileEntry);
      imageUrl = uploaded.url;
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
      imageUrl = imageUrlInput;
      storageProvider = imageUrlInput.includes("ik.imagekit.io")
        ? "imagekit"
        : imageUrlInput.startsWith("/")
        ? "local"
        : "url";
    }

    const created = await createManagedBlog({
      title,
      slug: slug || undefined,
      category,
      author,
      readTime,
      excerpt: excerpt || content,
      content: content || excerpt,
      status,
      imageUrl: imageUrl || undefined,
      imageFileId,
      storageProvider,
    });

    return apiSuccess(created, "Blog post created successfully.", undefined, 201);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to create blog post.";
    console.error("Failed to create blog:", err);
    return apiError(message, "SERVER_ERROR", undefined, 500);
  }
}
