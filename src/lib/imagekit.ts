import fs from "fs/promises";
import path from "path";
import crypto from "crypto";

const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_IMAGE_MIME_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
};

export function isImageKitConfigured(): boolean {
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY?.trim() || "";
  const urlEndpoint = process.env.IMAGEKIT_URL_ENDPOINT?.trim() || "";
  return (
    privateKey.length > 0 &&
    urlEndpoint.length > 0 &&
    !privateKey.includes("your_") &&
    !privateKey.startsWith("public_") &&
    !urlEndpoint.includes("your_")
  );
}

export function validateImageFile(file: File): string | null {
  if (!file || file.size === 0) {
    return "Please select a valid image file.";
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return "Image file must be 5 MB or smaller.";
  }
  if (!ALLOWED_IMAGE_MIME_TYPES[file.type]) {
    return "Unsupported image format. Please upload PNG, JPG, WebP, AVIF, or GIF.";
  }
  return null;
}

function getAuthHeader(): string {
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY?.trim() || "";
  return `Basic ${Buffer.from(`${privateKey}:`).toString("base64")}`;
}

export interface UploadedImageResult {
  url: string;
  fileId: string | null;
  storageProvider: "imagekit" | "local";
}

export async function uploadGalleryImage(
  file: File
): Promise<UploadedImageResult> {
  const validationError = validateImageFile(file);
  if (validationError) {
    throw new Error(validationError);
  }

  const ext = ALLOWED_IMAGE_MIME_TYPES[file.type];
  const baseName = path
    .basename(file.name, path.extname(file.name))
    .replace(/[^a-zA-Z0-9-_]/g, "-")
    .slice(0, 60) || "product-image";
  const safeFileName = `${baseName}-${Date.now()}.${ext}`;
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  if (isImageKitConfigured()) {
    const form = new FormData();
    form.append(
      "file",
      new Blob([buffer], { type: file.type }),
      safeFileName
    );
    form.append("fileName", safeFileName);
    form.append("folder", "/the-colour-galaxy/gallery");
    form.append("useUniqueFileName", "true");

    const response = await fetch("https://upload.imagekit.io/api/v1/files/upload", {
      method: "POST",
      headers: {
        Authorization: getAuthHeader(),
      },
      body: form,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `ImageKit upload failed (${response.status}): ${errorText.slice(0, 200)}`
      );
    }

    const data = (await response.json()) as { fileId: string; url: string };
    return {
      url: data.url,
      fileId: data.fileId,
      storageProvider: "imagekit",
    };
  }

  // Fallback local storage while ImageKit keys are not yet added to .env.local
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
  const localName = `${crypto.randomUUID()}.${ext}`;
  const filePath = path.join(UPLOADS_DIR, localName);
  await fs.writeFile(filePath, buffer);

  return {
    url: `/uploads/${localName}`,
    fileId: null,
    storageProvider: "local",
  };
}

export async function removeStoredImage(
  imageUrl: string,
  fileId: string | null,
  storageProvider: "imagekit" | "local" | "url"
): Promise<void> {
  if (storageProvider === "imagekit" && fileId && isImageKitConfigured()) {
    const response = await fetch(
      `https://api.imagekit.io/v1/files/${encodeURIComponent(fileId)}`,
      {
        method: "DELETE",
        headers: {
          Authorization: getAuthHeader(),
        },
      }
    );
    if (!response.ok && response.status !== 404) {
      const errorText = await response.text();
      console.warn(
        `ImageKit delete failed for ${fileId} (${response.status}): ${errorText.slice(0, 200)}`
      );
    }
    return;
  }

  // Only delete files created by admin upload under /uploads/ (never built-in /assets/product/* files)
  if (
    storageProvider === "local" &&
    imageUrl.startsWith("/uploads/") &&
    !imageUrl.includes("..")
  ) {
    const fileName = path.basename(imageUrl);
    const filePath = path.join(UPLOADS_DIR, fileName);
    try {
      await fs.unlink(filePath);
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code !== "ENOENT") {
        console.warn(`Local upload delete failed for ${fileName}`, err);
      }
    }
  }
}
