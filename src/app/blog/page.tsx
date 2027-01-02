import Link from "next/link";
import Image from "next/image";
import { Calendar, User, ArrowRight, Clock } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { SubpageHero } from "@/components/shared/SubpageHero";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { listManagedBlogs } from "@/lib/blog-store";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Blog & Knowledge Centre | The Colour Galaxy | Pune",
  description:
    "Educational articles and technical guidance on automotive paints, 2K clearcoats, sanding techniques, and industrial coatings.",
};

function formatDate(iso: string | null): string {
  if (!iso) return "Latest";
  try {
    return new Date(iso).toLocaleDateString("en-IN", {
      month: "long",
      year: "numeric",
    });
  } catch {
    return "Latest";
  }
}

export default async function BlogPage() {
  const posts = await listManagedBlogs();

  return (
    <div className="min-h-screen flex flex-col bg-tcg-dotted text-[#0D0E14]">
      <TopContactBar />
      <Header />

      {/* Hero Banner */}
      <SubpageHero
        eyebrow="The Colour Galaxy"
        title="Blog & Technical Knowledge Centre"
        description="Practical insights, application guides, and best practices curated by refinishing and coating specialists in Pune."
        breadcrumb={[{ label: "Blog & Knowledge Centre" }]}
      />

      {/* Main Articles Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full space-y-16">
        {posts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E6E4DF] p-12 text-center text-sm text-[#525563]">
            No published articles yet. Check back soon.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <article
                key={post.id}
                className="rounded-2xl border border-[#E5E5E5] bg-white hover:border-[#532C8C] hover:shadow-2xl hover:shadow-blue-600/15 hover:-translate-y-2.5 transition-all duration-350 ease-out flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  {post.imageUrl && (
                    <Link href={`/blog/${post.slug}`} className="block h-44 bg-[#FAF9F7] border-b border-[#E6E4DF] overflow-hidden">
                      <Image
                        src={post.imageUrl}
                        alt={post.title}
                        width={480}
                        height={240}
                        unoptimized
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </Link>
                  )}

                  <div className="p-8 space-y-4">
                    <div className="flex justify-between items-center text-[11px] text-gray-500">
                      <span className="px-2.5 py-1 rounded bg-[#F3F3F3] font-bold uppercase tracking-wider text-[#532C8C]">
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {post.readTime}
                      </span>
                    </div>

                    <h2 className="text-lg font-extrabold text-[#0D0E14] group-hover:text-[#F36F21] transition leading-snug">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>

                    <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" /> {post.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />{" "}
                        {formatDate(post.publishedAt || post.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-[#F9F9F9] border-t border-gray-100">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#0D0E14] hover:bg-[#532C8C] text-white font-bold text-xs uppercase tracking-wider text-center transition shadow-sm flex items-center justify-center gap-2"
                  >
                    <span>Read Technical Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Specialist Enquiry Box */}
        <div className="p-10 rounded-2xl bg-white text-[#0D0E14] border border-[#E6E4DF] flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-l-[#532C8C] shadow-xl">
          <div>
            <h3 className="text-xl font-bold text-[#0D0E14]">
              Have a Specific Technical Question?
            </h3>
            <p className="text-xs text-[#525563] mt-1 max-w-xl">
              Our in-house paint chemists and application specialists can assist with curing troubleshooting, nozzle sizing, and chemical compatibility.
            </p>
          </div>
          <Link
            href="/contact-us"
            className="px-6 py-3.5 rounded bg-[#532C8C] hover:bg-[#F36F21] text-white font-extrabold text-xs uppercase tracking-wider transition shadow-md shrink-0"
          >
            Ask a Specialist
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
