import crypto from "crypto";
import { ContentStatus, Prisma, StorageProvider } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { removeStoredImage } from "@/lib/imagekit";

export type BlogStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export interface ManagedBlog {
  id: string;
  title: string;
  slug: string;
  category: string;
  author: string;
  readTime: string;
  excerpt: string;
  content: string;
  status: BlogStatus;
  imageUrl: string;
  imageFileId: string | null;
  storageProvider: "imagekit" | "local" | "url";
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface BlogUpsertInput {
  title: string;
  slug?: string;
  category?: string;
  author?: string;
  readTime?: string;
  excerpt?: string;
  content?: string;
  status?: BlogStatus;
  imageUrl?: string;
  imageFileId?: string | null;
  storageProvider?: "imagekit" | "local" | "url";
  removeImage?: boolean;
}

export const BLOG_CATEGORIES = [
  "Automotive Refinish",
  "Surface Preparation",
  "Abrasives",
  "Detailing",
  "Industrial Paints",
  "Colour Matching",
];

const SEED_BLOG_POSTS = [
  {
    slug: "introduction-to-automotive-paint-systems",
    title: "Introduction to Automotive 2K Paint Systems & Mixing Ratios",
    category: "Automotive Refinish",
    author: "Technical Team",
    readTime: "5 min read",
    excerpt:
      "Understanding the chemical difference between 1K air-dry acrylics and 2K polyurethane systems, including the critical role of isocyanate hardeners.",
    content: `Two-component (2K) polyurethane paint systems are the industry standard for modern automotive refinishing because they cure through a controlled chemical cross-linking reaction rather than simple solvent evaporation.

Mixing Ratio Discipline:
Always measure basecoat/clearcoat, hardener, and reactive thinner by volume or weight using calibrated mixing cups (such as 2:1 or 4:1 scales). Under-catalyzing leads to soft films and poor solvent resistance, while over-catalyzing can cause brittleness and gloss loss.

Flash-Off & Booth Curing:
Allow proper flash-off time (typically 5–10 minutes at 25°C) between coats so trapped solvents escape cleanly before baking or applying clearcoat.`,
  },
  {
    slug: "importance-of-proper-surface-preparation",
    title: "Why Surface Preparation Governs 80% of Paint Longevity",
    category: "Surface Preparation",
    author: "Technical Team",
    readTime: "6 min read",
    excerpt:
      "A deep dive into silicone degreasing, grit progression from P80 to P800, and eliminating feather-edge peeling in auto collision repairs.",
    content: `Even the highest-grade 2K clearcoat will fail prematurely if applied over contaminated or poorly profiled substrates.

1. Wax & Silicone Removal:
Always wipe panels twice using a clean microfibre cloth and an anti-static wax & grease remover before any sanding begins — sanding first grinds contaminants deeper into the substrate.

2. Progressive Grit Steps:
Never jump more than 100–150 grit steps between passes (e.g., P80 → P150 → P240 → P320 on filler, and P400–P500 dry / P800 wet before basecoat). Skipping grits leaves deep sand scratches that sink and map through the finished topcoat.`,
  },
  {
    slug: "abrasives-and-sanding-basics",
    title: "Abrasives & Sanding Fundamentals: Ceramic vs Aluminum Oxide",
    category: "Abrasives",
    author: "Technical Team",
    readTime: "4 min read",
    excerpt:
      "Why modern multi-air hook & loop ceramic discs run cooler, eliminate loading, and cut 30% faster than traditional silicon carbide papers.",
    content: `Choosing the right abrasive grain directly reduces technician fatigue and material cost per panel.

Precision-Shaped Ceramic Grains:
Engineered ceramic grains fracture cleanly under pressure to continuously expose sharp new cutting edges, cutting up to 30% faster while generating less heat on clearcoat and e-coat.

Multi-Hole Dust Extraction:
Pairing multi-hole or mesh discs (such as 3M Xtract Cubitron or Norton Multi-Air) with vacuum sanders prevents premature pilling/clogging and keeps the spray booth clean.`,
  },
  {
    slug: "polishing-and-finishing-compounds",
    title: "Mastering Paint Correction: From Scratch Removal to Deep Gloss",
    category: "Detailing",
    author: "Technical Team",
    readTime: "5 min read",
    excerpt:
      "Step-by-step guidance on eliminating P1500-P3000 sanding scratches using 3M 1-step rubbing compounds and waffle foam pad rotation.",
    content: `Post-paint nib removal and polishing require matching the pad stiffness and compound cut to the clearcoat hardness.

Stage 1 — Heavy Cut:
Use a wool pad or firm compounding foam pad with fast-cut rubbing compound at 1,400–1,800 RPM to level P1500–P3000 wet-sanding haze.

Stage 2 — Swirl & Hologram Elimination:
Switch to a convoluted waffle finishing foam pad and ultra-fine polish at lower speed, overlapping passes by 50% and wiping clean with a plush microfibre towel.`,
  },
  {
    slug: "understanding-industrial-epoxy-coatings",
    title: "Industrial Coatings: When to Choose Epoxy vs Aliphatic Polyurethane",
    category: "Industrial Paints",
    author: "Technical Team",
    readTime: "7 min read",
    excerpt:
      "Epoxy provides impenetrable adhesion and chemical resistance; PU provides UV stability. Why pairing them creates the ultimate exterior barrier.",
    content: `In structural steel, fabrication, and factory machinery protection, epoxy and polyurethane coatings serve complementary roles.

Epoxy Primers & Midcoats:
Polyamide and zinc-phosphate epoxy primers deliver unmatched metal adhesion, moisture barrier protection, and chemical resistance. However, epoxies chalk under prolonged UV sunlight.

Aliphatic PU Topcoats:
Applying an aliphatic polyurethane enamel over an epoxy barrier seals the system with long-term UV gloss retention and weather resistance.`,
  },
  {
    slug: "computerized-colour-matching-concepts",
    title: "The Science of Shade Matching: Metallic Flake Orientation & Tinting",
    category: "Colour Matching",
    author: "Technical Team",
    readTime: "6 min read",
    excerpt:
      "How spectrophotometers analyze light reflectance and how spray pressure affects the visual flop effect of automotive pearls and metallic basecoats.",
    content: `Modern OEM finishes rely on multi-angle metallic flakes and tri-coat pearls whose appearance shifts depending on viewing angle (face vs. flop).

Spectrophotometer Scanning:
Multi-angle optical sensors measure weathered panels or fuel lids across 5+ viewing angles to calculate exact pigment formulas in our computerized tinting bank.

Spray Technique Consistency:
Even with a perfect formula, air pressure and gun distance alter metallic flake orientation — always verify with a sprayed test card under daylight D65 inspection lighting.`,
  },
];

export function slugifyBlog(text: string): string {
  return (
    text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 200) || `post-${Date.now()}`
  );
}

const globalForBlogSeed = globalThis as unknown as {
  tcgBlogSeedPromise?: Promise<void>;
};

async function runSeedBlogs(): Promise<void> {
  const count = await prisma.blog.count();
  if (count > 0) return;

  for (const post of SEED_BLOG_POSTS) {
    const catSlug = slugifyBlog(post.category);
    const cat = await prisma.blogCategory.upsert({
      where: { slug: catSlug },
      update: { name: post.category },
      create: { name: post.category, slug: catSlug },
    });

    const authorTagSlug = `meta-author-${slugifyBlog(post.author)}`;
    const authorTag = await prisma.blogTag.upsert({
      where: { slug: authorTagSlug },
      update: { name: `author:${post.author}` },
      create: { name: `author:${post.author}`, slug: authorTagSlug },
    });

    const readTagSlug = `meta-read-${slugifyBlog(post.readTime)}`;
    const readTag = await prisma.blogTag.upsert({
      where: { slug: readTagSlug },
      update: { name: `read:${post.readTime}` },
      create: { name: `read:${post.readTime}`, slug: readTagSlug },
    });

    await prisma.blog.upsert({
      where: { slug: post.slug },
      update: {},
      create: {
        title: post.title,
        slug: post.slug,
        categoryId: cat.id,
        excerpt: post.excerpt,
        content: post.content,
        status: ContentStatus.PUBLISHED,
        publishedAt: new Date("2026-11-15T10:00:00Z"),
        tags: {
          create: [{ tagId: authorTag.id }, { tagId: readTag.id }],
        },
      },
    });
  }
}

export async function ensureSeededBlogs(): Promise<void> {
  if (!globalForBlogSeed.tcgBlogSeedPromise) {
    globalForBlogSeed.tcgBlogSeedPromise = runSeedBlogs().catch((err) => {
      globalForBlogSeed.tcgBlogSeedPromise = undefined;
      throw err;
    });
  }
  await globalForBlogSeed.tcgBlogSeedPromise;
}

type PrismaBlogWithRelations = Prisma.BlogGetPayload<{
  include: {
    category: true;
    tags: { include: { tag: true } };
  };
}>;

async function mapPrismaBlog(row: PrismaBlogWithRelations): Promise<ManagedBlog> {
  let author = "Technical Team";
  let readTime = "5 min read";

  for (const bt of row.tags) {
    if (bt.tag.name.startsWith("author:")) {
      author = bt.tag.name.slice("author:".length) || author;
    } else if (bt.tag.name.startsWith("read:")) {
      readTime = bt.tag.name.slice("read:".length) || readTime;
    }
  }

  let imageUrl = "";
  let imageFileId: string | null = null;
  let storageProvider: "imagekit" | "local" | "url" = "url";

  if (row.featuredImageId) {
    const media = await prisma.mediaAsset.findUnique({
      where: { id: row.featuredImageId },
    });
    if (media) {
      imageUrl = media.publicUrl || media.storageKey || "";
      if (media.storageProvider === StorageProvider.IMAGEKIT) {
        storageProvider = "imagekit";
        imageFileId = media.storageKey;
      } else if (
        imageUrl.startsWith("/uploads/") ||
        imageUrl.startsWith("/assets/")
      ) {
        storageProvider = "local";
      }
    }
  }

  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    category: row.category?.name || "Automotive Refinish",
    author,
    readTime,
    excerpt: row.excerpt || "",
    content: row.content,
    status: row.status as BlogStatus,
    imageUrl,
    imageFileId,
    storageProvider,
    publishedAt: row.publishedAt ? row.publishedAt.toISOString() : null,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

async function generateUniqueBlogSlug(
  base: string,
  excludeId?: string
): Promise<string> {
  let candidate = slugifyBlog(base);
  for (let i = 0; i < 20; i++) {
    const existing = await prisma.blog.findFirst({
      where: {
        slug: candidate,
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
      select: { id: true },
    });
    if (!existing) return candidate;
    candidate = `${slugifyBlog(base)}-${i + 2}`;
  }
  return `${slugifyBlog(base)}-${crypto.randomBytes(3).toString("hex")}`;
}

async function resolveBlogTags(author: string, readTime: string) {
  const cleanAuthor = author.trim() || "Technical Team";
  const cleanRead = readTime.trim() || "5 min read";

  const authorSlug = `meta-author-${slugifyBlog(cleanAuthor)}`;
  const authorTag = await prisma.blogTag.upsert({
    where: { slug: authorSlug },
    update: { name: `author:${cleanAuthor}` },
    create: { name: `author:${cleanAuthor}`, slug: authorSlug },
  });

  const readSlug = `meta-read-${slugifyBlog(cleanRead)}`;
  const readTag = await prisma.blogTag.upsert({
    where: { slug: readSlug },
    update: { name: `read:${cleanRead}` },
    create: { name: `read:${cleanRead}`, slug: readSlug },
  });

  return [authorTag.id, readTag.id];
}

export async function listManagedBlogs(options?: {
  includeDrafts?: boolean;
}): Promise<ManagedBlog[]> {
  await ensureSeededBlogs();
  const rows = await prisma.blog.findMany({
    where: options?.includeDrafts
      ? {}
      : { status: ContentStatus.PUBLISHED },
    include: {
      category: true,
      tags: { include: { tag: true } },
    },
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
  });

  return Promise.all(rows.map(mapPrismaBlog));
}

export async function getManagedBlogBySlug(
  slug: string
): Promise<ManagedBlog | null> {
  await ensureSeededBlogs();
  const row = await prisma.blog.findFirst({
    where: { slug, status: ContentStatus.PUBLISHED },
    include: {
      category: true,
      tags: { include: { tag: true } },
    },
  });
  return row ? mapPrismaBlog(row) : null;
}

export async function getManagedBlogById(
  id: string
): Promise<ManagedBlog | null> {
  await ensureSeededBlogs();
  const row = await prisma.blog.findUnique({
    where: { id },
    include: {
      category: true,
      tags: { include: { tag: true } },
    },
  });
  return row ? mapPrismaBlog(row) : null;
}

export async function createManagedBlog(
  input: BlogUpsertInput
): Promise<ManagedBlog> {
  await ensureSeededBlogs();
  const catName = input.category?.trim() || "Automotive Refinish";
  const cat = await prisma.blogCategory.upsert({
    where: { slug: slugifyBlog(catName) },
    update: { name: catName },
    create: { name: catName, slug: slugifyBlog(catName) },
  });

  const uniqueSlug = await generateUniqueBlogSlug(input.slug || input.title);
  const tagIds = await resolveBlogTags(
    input.author || "Technical Team",
    input.readTime || "5 min read"
  );

  let featuredImageId: string | null = null;
  if (input.imageUrl) {
    const media = await prisma.mediaAsset.create({
      data: {
        fileName: input.imageUrl.split("/").pop() || `${uniqueSlug}.png`,
        originalFileName: input.imageUrl.split("/").pop() || `${uniqueSlug}.png`,
        fileType: "image/png",
        fileSize: BigInt(0),
        storageProvider:
          input.storageProvider === "imagekit"
            ? StorageProvider.IMAGEKIT
            : StorageProvider.OTHER,
        storageKey: input.imageFileId || input.imageUrl,
        publicUrl: input.imageUrl,
        altText: input.title.trim().slice(0, 255),
        isPublic: true,
      },
    });
    featuredImageId = media.id;
  }

  const status = (input.status || "PUBLISHED") as ContentStatus;

  const created = await prisma.blog.create({
    data: {
      title: input.title.trim().slice(0, 250),
      slug: uniqueSlug,
      categoryId: cat.id,
      excerpt: (input.excerpt || input.content || "").slice(0, 500),
      content: input.content || input.excerpt || "",
      featuredImageId,
      status,
      publishedAt: status === ContentStatus.PUBLISHED ? new Date() : null,
      tags: {
        create: tagIds.map((tagId) => ({ tagId })),
      },
    },
    include: {
      category: true,
      tags: { include: { tag: true } },
    },
  });

  return mapPrismaBlog(created);
}

export async function updateManagedBlog(
  id: string,
  input: Partial<BlogUpsertInput>
): Promise<ManagedBlog | null> {
  await ensureSeededBlogs();
  const existing = await prisma.blog.findUnique({
    where: { id },
    include: {
      category: true,
      tags: { include: { tag: true } },
    },
  });
  if (!existing) return null;

  const mapped = await mapPrismaBlog(existing);

  const nextCatName = input.category?.trim() || mapped.category;
  const cat = await prisma.blogCategory.upsert({
    where: { slug: slugifyBlog(nextCatName) },
    update: { name: nextCatName },
    create: { name: nextCatName, slug: slugifyBlog(nextCatName) },
  });

  const nextSlug =
    input.slug && input.slug.trim() !== existing.slug
      ? await generateUniqueBlogSlug(input.slug, id)
      : existing.slug;

  let nextFeaturedImageId = existing.featuredImageId;
  if (input.removeImage) {
    if (mapped.imageUrl) {
      await removeStoredImage(
        mapped.imageUrl,
        mapped.imageFileId,
        mapped.storageProvider
      );
    }
    nextFeaturedImageId = null;
  } else if (input.imageUrl && input.imageUrl !== mapped.imageUrl) {
    if (mapped.imageUrl) {
      await removeStoredImage(
        mapped.imageUrl,
        mapped.imageFileId,
        mapped.storageProvider
      );
    }
    const media = await prisma.mediaAsset.create({
      data: {
        fileName: input.imageUrl.split("/").pop() || `${nextSlug}.png`,
        originalFileName: input.imageUrl.split("/").pop() || `${nextSlug}.png`,
        fileType: "image/png",
        fileSize: BigInt(0),
        storageProvider:
          input.storageProvider === "imagekit"
            ? StorageProvider.IMAGEKIT
            : StorageProvider.OTHER,
        storageKey: input.imageFileId || input.imageUrl,
        publicUrl: input.imageUrl,
        altText: (input.title || existing.title).slice(0, 255),
        isPublic: true,
      },
    });
    nextFeaturedImageId = media.id;
  }

  const tagIds = await resolveBlogTags(
    input.author ?? mapped.author,
    input.readTime ?? mapped.readTime
  );
  await prisma.blogPostTag.deleteMany({ where: { blogId: id } });

  const nextStatus = (input.status ?? existing.status) as ContentStatus;

  const updated = await prisma.blog.update({
    where: { id },
    data: {
      title:
        input.title !== undefined
          ? input.title.trim().slice(0, 250)
          : existing.title,
      slug: nextSlug,
      categoryId: cat.id,
      excerpt:
        input.excerpt !== undefined
          ? input.excerpt.slice(0, 500)
          : existing.excerpt,
      content: input.content !== undefined ? input.content : existing.content,
      featuredImageId: nextFeaturedImageId,
      status: nextStatus,
      publishedAt:
        nextStatus === ContentStatus.PUBLISHED && !existing.publishedAt
          ? new Date()
          : existing.publishedAt,
      tags: {
        create: tagIds.map((tagId) => ({ tagId })),
      },
    },
    include: {
      category: true,
      tags: { include: { tag: true } },
    },
  });

  return mapPrismaBlog(updated);
}

export async function deleteManagedBlog(id: string): Promise<boolean> {
  await ensureSeededBlogs();
  const existing = await prisma.blog.findUnique({
    where: { id },
    include: {
      category: true,
      tags: { include: { tag: true } },
    },
  });
  if (!existing) return false;

  const mapped = await mapPrismaBlog(existing);
  if (mapped.imageUrl) {
    await removeStoredImage(
      mapped.imageUrl,
      mapped.imageFileId,
      mapped.storageProvider
    );
  }

  await prisma.blog.delete({ where: { id } });
  return true;
}
