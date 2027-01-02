import { NextRequest } from "next/server";
import { listManagedProducts } from "@/lib/product-store";
import { apiSuccess, apiError } from "@/lib/api-response";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category") || undefined;
    const brandSlug = searchParams.get("brand") || undefined;

    const products = await listManagedProducts({
      category,
      brandSlug,
    });

    return apiSuccess(products, "Products fetched successfully.");
  } catch (err) {
    console.error("Failed to list products:", err);
    return apiError("Failed to fetch products.", "SERVER_ERROR", undefined, 500);
  }
}
