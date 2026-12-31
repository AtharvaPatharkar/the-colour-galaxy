import { z } from "zod";
import { getAdminSession } from "@/lib/admin-auth";
import { updateEnquiry, deleteEnquiry } from "@/lib/admin-store";
import { apiSuccess, apiError } from "@/lib/api-response";

const patchSchema = z.object({
  status: z
    .enum(["NEW", "CONTACTED", "IN_PROGRESS", "CONVERTED", "REJECTED"])
    .optional(),
  internalNotes: z.string().max(2000).optional(),
});

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, context: RouteContext) {
  const session = await getAdminSession();
  if (!session) {
    return apiError("Unauthorized", "UNAUTHORIZED", undefined, 401);
  }

  try {
    const { id } = await context.params;
    const body = await request.json();
    const parsed = patchSchema.safeParse(body);

    if (!parsed.success) {
      return apiError(
        parsed.error.issues[0]?.message || "Invalid update payload.",
        "VALIDATION_ERROR",
        undefined,
        400
      );
    }

    const updated = await updateEnquiry(id, parsed.data);
    if (!updated) {
      return apiError("Enquiry not found.", "NOT_FOUND", undefined, 404);
    }

    return apiSuccess(updated, "Enquiry updated successfully.");
  } catch (err) {
    console.error("Failed to update enquiry:", err);
    return apiError("Failed to update enquiry.", "SERVER_ERROR", undefined, 500);
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const session = await getAdminSession();
  if (!session) {
    return apiError("Unauthorized", "UNAUTHORIZED", undefined, 401);
  }

  try {
    const { id } = await context.params;
    const deleted = await deleteEnquiry(id);
    if (!deleted) {
      return apiError("Enquiry not found.", "NOT_FOUND", undefined, 404);
    }

    return apiSuccess({ id }, "Enquiry deleted successfully.");
  } catch (err) {
    console.error("Failed to delete enquiry:", err);
    return apiError("Failed to delete enquiry.", "SERVER_ERROR", undefined, 500);
  }
}
