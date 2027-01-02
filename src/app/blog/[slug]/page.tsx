import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User, ArrowRight } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { getManagedBlogBySlug } from "@/lib/blog-store";

export const dynamic = "force-dynamic";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

function formatDate(iso: string | null): string {
  if (!iso) return "Latest";
  try {
    return new Date(iso).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return "Latest";
  }
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = await getManagedBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const paragraphs = post.content
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="min-h-screen flex flex-col bg-tcg-dotted text-[#0D0E14]">
      <TopContactBar />
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full space-y-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-black transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Knowledge Centre
        </Link>

        <article className="bg-white rounded-3xl border border-[#E6E4DF] shadow-sm overflow-hidden">
          {post.imageUrl && (
            <div className="max-h-[380px] w-full bg-[#FAF9F7] border-b border-[#E6E4DF] overflow-hidden">
              <Image
                src={post.imageUrl}
                alt={post.title}
                width={960}
                height={420}
                unoptimized
                className="w-full h-full object-cover max-h-[380px]"
              />
            </div>
          )}

          <div className="p-6 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#525563]">
              <span className="px-3 py-1 rounded-full bg-[#F5F0FC] text-[#532C8C] font-bold uppercase tracking-wider text-[11px]">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <User className="w-3.5 h-3.5" /> {post.author}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {post.readTime}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />{" "}
                {formatDate(post.publishedAt || post.createdAt)}
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0D0E14] tracking-tight leading-tight">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="text-sm sm:text-base text-[#525563] font-medium leading-relaxed border-l-4 border-[#F36F21] pl-4 py-1 bg-[#FAF9F7] rounded-r-xl">
                {post.excerpt}
              </p>
            )}

            <div className="pt-4 border-t border-[#E6E4DF] space-y-4 text-sm sm:text-[15px] text-[#272935] leading-relaxed">
              {paragraphs.map((para, idx) => (
                <p key={idx} className="whitespace-pre-line">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </article>

        <div className="p-8 rounded-2xl bg-white border border-[#E6E4DF] flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-l-[#532C8C] shadow-sm">
          <div>
            <h3 className="text-lg font-bold text-[#0D0E14]">
              Need Technical Assistance or Product Recommendations?
            </h3>
            <p className="text-xs text-[#525563] mt-1">
              Talk to our Pune paint &amp; abrasive specialists for tailored system advice.
            </p>
          </div>
          <Link
            href="/request-a-quote"
            className="px-6 py-3 rounded-xl bg-[#532C8C] hover:bg-[#F36F21] text-white font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition shrink-0"
          >
            <span>Request Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
