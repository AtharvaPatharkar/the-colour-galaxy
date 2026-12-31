import { getAdminSession } from "@/lib/admin-auth";
import { apiSuccess, apiError } from "@/lib/api-response";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return apiError("Unauthorized", "UNAUTHORIZED", undefined, 401);
  }
  return apiSuccess({ email: session.email, exp: session.exp });
}
