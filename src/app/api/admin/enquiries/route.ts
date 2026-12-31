import { getAdminSession } from "@/lib/admin-auth";
import { listEnquiries } from "@/lib/admin-store";
import { apiSuccess, apiError } from "@/lib/api-response";

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return apiError("Unauthorized", "UNAUTHORIZED", undefined, 401);
  }

  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status")?.trim() || "";
    const source = searchParams.get("source")?.trim() || "";
    const query = searchParams.get("q")?.trim().toLowerCase() || "";

    let items = await listEnquiries();

    if (status && status !== "ALL") {
      items = items.filter((item) => item.status === status);
    }
    if (source && source !== "ALL") {
      items = items.filter((item) => item.source === source);
    }
    if (query) {
      items = items.filter((item) =>
        [
          item.name,
          item.mobile,
          item.email,
          item.company,
          item.city,
          item.category,
          item.product,
          item.subject,
          item.message,
          item.vehicle,
          item.shadeCode,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query)
      );
    }

    return apiSuccess(items, "Enquiries fetched successfully.", {
      total: items.length,
    });
  } catch (err) {
    console.error("Failed to list enquiries:", err);
    return apiError("Failed to fetch enquiries.", "SERVER_ERROR", undefined, 500);
  }
}
