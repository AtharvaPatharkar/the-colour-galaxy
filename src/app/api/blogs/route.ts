import { listManagedBlogs } from "@/lib/blog-store";
import { apiSuccess, apiError } from "@/lib/api-response";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const posts = await listManagedBlogs();
    return apiSuccess(posts, "Blogs fetched successfully.");
  } catch (err) {
    console.error("Failed to fetch blogs:", err);
    return apiError("Failed to fetch blogs.", "SERVER_ERROR", undefined, 500);
  }
}
