import Link from "next/link";
import { 
  BookOpen, 
  Calendar, 
  User, 
  ChevronRight, 
  ArrowRight, 
  Clock,
  Layers
} from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";

export const metadata = {
  title: "Blog & Knowledge Centre | The Colour Galaxy | Pune",
  description: "Educational articles and technical guidance on automotive paints, 2K clearcoats, sanding techniques, and industrial coatings.",
};

const BLOG_POSTS = [
  {
    slug: "introduction-to-automotive-paint-systems",
    title: "Introduction to Automotive 2K Paint Systems & Mixing Ratios",
    category: "Automotive Refinish",
    author: "Technical Team",
    date: "November 2026",
    readTime: "5 min read",
    excerpt: "Understanding the chemical difference between 1K air-dry acrylics and 2K polyurethane systems, including the critical role of isocyanate hardeners."
  },
  {
    slug: "importance-of-proper-surface-preparation",
    title: "Why Surface Preparation Governs 80% of Paint Longevity",
    category: "Surface Preparation",
    author: "Technical Team",
    date: "November 2026",
    readTime: "6 min read",
    excerpt: "A deep dive into silicone degreasing, grit progression from P80 to P800, and eliminating feather-edge peeling in auto collision repairs."
  },
  {
    slug: "abrasives-and-sanding-basics",
    title: "Abrasives & Sanding Fundamentals: Ceramic vs Aluminum Oxide",
    category: "Abrasives",
    author: "Technical Team",
    date: "November 2026",
    readTime: "4 min read",
    excerpt: "Why modern multi-air hook & loop ceramic discs run cooler, eliminate loading, and cut 30% faster than traditional silicon carbide papers."
  },
  {
    slug: "polishing-and-finishing-compounds",
    title: "Mastering Paint Correction: From Scratch Removal to Deep Gloss",
    category: "Detailing",
    author: "Technical Team",
    date: "November 2026",
    readTime: "5 min read",
    excerpt: "Step-by-step guidance on eliminating P1500-P3000 sanding scratches using 3M 1-step rubbing compounds and waffle foam pad rotation."
  },
  {
    slug: "understanding-industrial-epoxy-coatings",
    title: "Industrial Coatings: When to Choose Epoxy vs Aliphatic Polyurethane",
    category: "Industrial Paints",
    author: "Technical Team",
    date: "November 2026",
    readTime: "7 min read",
    excerpt: "Epoxy provides impenetrable adhesion and chemical resistance; PU provides UV stability. Why pairing them creates the ultimate exterior barrier."
  },
  {
    slug: "computerized-colour-matching-concepts",
    title: "The Science of Shade Matching: Metallic Flake Orientation & Tinting",
    category: "Colour Matching",
    author: "Technical Team",
    date: "November 2026",
    readTime: "6 min read",
    excerpt: "How spectrophotometers analyze light reflectance and how spray pressure affects the visual flop effect of automotive pearls and metallic basecoats."
  }
];

export default function BlogPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <TopContactBar />
      <Header />

      {/* Hero Banner */}
      <section className="bg-fluid-banner text-white py-16 px-4 sm:px-6 lg:px-8 border-b-2 border-[#10B981]">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Link href="/" className="hover:text-[#10B981] transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#10B981] font-semibold">Blog & Knowledge Centre</span>
          </div>
          <span className="inline-block px-3 py-1 rounded bg-[#10B981]/20 border border-[#10B981] text-[#10B981] text-xs font-bold tracking-wider uppercase">
            Technical Knowledge
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Blog & Technical Knowledge Centre
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl font-light leading-relaxed">
            Practical insights, application guides, and best practices curated by refinishing and coating specialists in Pune.
          </p>
        </div>
      </section>

      {/* Main Articles Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="rounded-2xl border border-[#E5E5E5] bg-white hover:border-[#10B981] hover:shadow-2xl hover:shadow-emerald-500/15 hover:-translate-y-2.5 transition-all duration-350 ease-out flex flex-col justify-between overflow-hidden group"
            >
              <div className="p-8 space-y-4">
                <div className="flex justify-between items-center text-[11px] text-gray-500">
                  <span className="px-2.5 py-1 rounded bg-[#F3F3F3] font-bold uppercase tracking-wider text-[#10B981]">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {post.readTime}
                  </span>
                </div>

                <h2 className="text-lg font-extrabold text-[#111111] group-hover:text-[#059669] transition leading-snug">
                  {post.title}
                </h2>

                <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" /> {post.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {post.date}
                  </span>
                </div>
              </div>

              <div className="p-6 bg-[#F9F9F9] border-t border-gray-100">
                <Link
                  href="/request-a-quote"
                  className="w-full py-2.5 px-4 rounded-xl bg-[#111111] hover:bg-black text-[#10B981] font-bold text-xs uppercase tracking-wider text-center block transition shadow-sm group-hover:bg-[#10B981] group-hover:text-black flex items-center justify-center gap-2"
                >
                  Consult on this Subject <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter / Enquiry Box */}
        <div className="p-10 rounded-2xl bg-[#111111] text-white flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-[#10B981] shadow-xl">
          <div>
            <h3 className="text-xl font-bold text-white">Have a Specific Technical Question?</h3>
            <p className="text-xs text-gray-300 mt-1 max-w-xl">
              Our in-house paint chemists and application specialists can assist with curing troubleshooting, nozzle sizing, and chemical compatibility.
            </p>
          </div>
          <Link
            href="/contact-us"
            className="px-6 py-3.5 rounded bg-[#10B981] hover:bg-[#059669] text-black font-extrabold text-xs uppercase tracking-wider transition shadow-md shrink-0"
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
