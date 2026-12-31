import { listGalleryItems } from "@/lib/admin-store";
import { apiSuccess, apiError } from "@/lib/api-response";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const items = await listGalleryItems();
    return apiSuccess(items, "Gallery items fetched successfully.");
  } catch (err) {
    console.error("Failed to fetch public gallery:", err);
    return apiError("Failed to fetch gallery items.", "SERVER_ERROR", undefined, 500);
  }
}
