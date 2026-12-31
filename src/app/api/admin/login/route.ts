import { z } from "zod";
import { NextResponse } from "next/server";
import {
  verifyAdminCredentials,
  createSessionToken,
  setAdminSessionCookie,
} from "@/lib/admin-auth";
import { apiError } from "@/lib/api-response";

const loginSchema = z.object({
  email: z.string().trim().min(1, "Admin ID / email is required"),
  password: z.string().min(1, "Password is required"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return apiError(
        parsed.error.issues[0]?.message || "Invalid login input",
        "VALIDATION_ERROR",
        undefined,
        400
      );
    }

    const { email, password } = parsed.data;
    if (!verifyAdminCredentials(email, password)) {
      return apiError(
        "Invalid Admin ID or password.",
        "UNAUTHORIZED",
        undefined,
        401
      );
    }

    const token = createSessionToken(email.trim());
    const response = NextResponse.json({
      success: true,
      message: "Signed in successfully.",
      data: { email: email.trim() },
    });
    setAdminSessionCookie(response, token, request);
    return response;
  } catch {
    return apiError("Unable to process login request.", "SERVER_ERROR", undefined, 500);
  }
}
