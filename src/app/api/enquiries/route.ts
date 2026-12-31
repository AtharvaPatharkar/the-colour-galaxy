import { z } from "zod";
import { createEnquiry } from "@/lib/admin-store";
import { sendEnquiryEmail } from "@/lib/mailer";
import { apiSuccess, apiError } from "@/lib/api-response";

const enquirySchema = z.object({
  source: z.enum(["quote", "contact", "colour-matching"]).default("quote"),
  name: z.string().trim().min(1, "Name is required").max(150),
  mobile: z.string().trim().min(5, "Mobile number is required").max(30),
  email: z.string().trim().max(255).optional().default(""),
  company: z.string().trim().max(180).optional().default(""),
  city: z.string().trim().max(120).optional().default(""),
  category: z.string().trim().max(150).optional().default(""),
  product: z.string().trim().max(220).optional().default(""),
  subject: z.string().trim().max(200).optional().default(""),
  message: z.string().trim().max(3000).optional().default(""),
  isBulk: z.boolean().optional().default(false),
  vehicle: z.string().trim().max(180).optional().default(""),
  shadeCode: z.string().trim().max(120).optional().default(""),
  quantity: z.string().trim().max(100).optional().default(""),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);

    if (!parsed.success) {
      return apiError(
        parsed.error.issues[0]?.message || "Invalid enquiry details.",
        "VALIDATION_ERROR",
        undefined,
        400
      );
    }

    const record = await createEnquiry(parsed.data);

    let emailSent = false;
    try {
      const mailResult = await sendEnquiryEmail(record);
      emailSent = mailResult.sent;
      if (!mailResult.sent) {
        console.warn("Enquiry email skipped:", mailResult.reason);
      }
    } catch (mailError) {
      console.error("Failed to send enquiry email via Brevo SMTP:", mailError);
    }

    return apiSuccess(
      { ...record, emailSent },
      "Enquiry submitted successfully.",
      undefined,
      201
    );
  } catch (err) {
    console.error("Failed to save enquiry:", err);
    return apiError(
      "Could not save enquiry. Please try again.",
      "SERVER_ERROR",
      undefined,
      500
    );
  }
}
