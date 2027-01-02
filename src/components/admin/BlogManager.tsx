"use client";

import { useState, useMemo, useRef } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Upload,
  X,
  ExternalLink,
  BookOpen,
  ImageOff,
  Save,
  Clock,
  User,
  Eye,
  EyeOff,
} from "lucide-react";
import type { ManagedBlog, BlogStatus } from "@/lib/blog-store";

interface BlogManagerProps {
  blogs: ManagedBlog[];
  onBlogsChange: (blogs: ManagedBlog[]) => void;
  onToast: (type: "success" | "error", text: string) => void;
}

const DEFAULT_BLOG_CATEGORIES = [
  "Automotive Refinish",
  "Surface Preparation",
  "Abrasives",
  "Detailing",
  "Industrial Paints",
  "Colour Matching",
];

interface BlogFormState {
  title: string;
  slug: string;
  category: string;
  author: string;
  readTime: string;
  status: BlogStatus;
  excerpt: string;
  content: string;
  imageUrl: string;
  removeImage: boolean;
}

function emptyBlogForm(): BlogFormState {
  return {
    title: "",
    slug: "",
    category: "Automotive Refinish",
    author: "Technical Team",
    readTime: "5 min read",
    status: "PUBLISHED",
    excerpt: "",
    content: "",
    imageUrl: "",
    removeImage: false,
  };
}

function blogToForm(b: ManagedBlog): BlogFormState {
  return {
    title: b.title,
    slug: b.slug,
    category: b.category,
    author: b.author,
    readTime: b.readTime,
    status: b.status,
    excerpt: b.excerpt,
    content: b.content,
    imageUrl: b.imageUrl || "",
    removeImage: false,
  };
}

export function BlogManager({
  blogs,
  onBlogsChange,
  onToast,
}: BlogManagerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<ManagedBlog | null>(null);
  const [form, setForm] = useState<BlogFormState>(emptyBlogForm);
  const [pickedFile, setPickedFile] = useState<File | null>(null);
  const [pickedPreview, setPickedPreview] = useState("");
  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredBlogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return blogs.filter((b) => {
      if (categoryFilter !== "ALL" && b.category !== categoryFilter) return false;
      if (statusFilter !== "ALL" && b.status !== statusFilter) return false;
      if (!q) return true;
      return [b.title, b.slug, b.category, b.author, b.excerpt, b.content]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [blogs, searchQuery, categoryFilter, statusFilter]);

  const openAddModal = () => {
    if (pickedPreview) URL.revokeObjectURL(pickedPreview);
    setEditingBlog(null);
    setForm(emptyBlogForm());
    setPickedFile(null);
    setPickedPreview("");
    setModalOpen(true);
  };

  const openEditModal = (blog: ManagedBlog) => {
    if (pickedPreview) URL.revokeObjectURL(pickedPreview);
    setEditingBlog(blog);
    setForm(blogToForm(blog));
    setPickedFile(null);
    setPickedPreview("");
    setModalOpen(true);
  };

  const closeModal = () => {
    if (pickedPreview) URL.revokeObjectURL(pickedPreview);
    setModalOpen(false);
    setEditingBlog(null);
    setPickedFile(null);
    setPickedPreview("");
  };

  const handleFilePick = (file: File | null) => {
    if (pickedPreview) URL.revokeObjectURL(pickedPreview);
    setPickedFile(file);
    setPickedPreview(file ? URL.createObjectURL(file) : "");
    if (file) {
      setForm((prev) => ({ ...prev, removeImage: false }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      onToast("error", "Blog title is required.");
      return;
    }

    setSaving(true);
    try {
      const fd = new FormData();
      fd.append("title", form.title.trim());
      if (form.slug.trim()) fd.append("slug", form.slug.trim());
      fd.append("category", form.category.trim() || "Automotive Refinish");
      fd.append("author", form.author.trim() || "Technical Team");
      fd.append("readTime", form.readTime.trim() || "5 min read");
      fd.append("status", form.status);
      fd.append("excerpt", form.excerpt.trim());
      fd.append("content", form.content.trim());

      if (pickedFile) {
        fd.append("file", pickedFile);
      } else if (form.removeImage) {
        fd.append("removeImage", "true");
      } else if (
        form.imageUrl.trim() &&
        (!editingBlog || form.imageUrl.trim() !== editingBlog.imageUrl)
      ) {
        fd.append("imageUrl", form.imageUrl.trim());
      }

      const url = editingBlog
        ? `/api/admin/blogs/${editingBlog.id}`
        : "/api/admin/blogs";
      const method = editingBlog ? "PUT" : "POST";

      const res = await fetch(url, { method, body: fd });
      const json = await res.json();
      if (!res.ok || !json.success) {
        onToast("error", json.message || "Could not save blog post.");
        return;
      }

      const saved: ManagedBlog = json.data;
      if (editingBlog) {
        onBlogsChange(blogs.map((b) => (b.id === saved.id ? saved : b)));
        onToast("success", `Updated "${saved.title}".`);
      } else {
        onBlogsChange([saved, ...blogs]);
        onToast("success", `Published "${saved.title}".`);
      }
      closeModal();
    } catch {
      onToast("error", "Network error saving blog post.");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (blog: ManagedBlog) => {
    const nextStatus: BlogStatus =
      blog.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    try {
      const fd = new FormData();
      fd.append("status", nextStatus);
      const res = await fetch(`/api/admin/blogs/${blog.id}`, {
        method: "PATCH",
        body: fd,
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        onToast("error", json.message || "Could not update status.");
        return;
      }
      onBlogsChange(blogs.map((b) => (b.id === blog.id ? json.data : b)));
      onToast(
        "success",
        nextStatus === "PUBLISHED"
          ? `"${blog.title}" is now live.`
          : `"${blog.title}" moved to Draft.`
      );
    } catch {
      onToast("error", "Network error updating blog status.");
    }
  };

  const handleDelete = async (blog: ManagedBlog) => {
    if (!window.confirm(`Delete article "${blog.title}"? This cannot be undone.`)) {
      return;
    }
    try {
      const res = await fetch(`/api/admin/blogs/${blog.id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        onToast("error", json.message || "Could not delete blog post.");
        return;
      }
      onBlogsChange(blogs.filter((b) => b.id !== blog.id));
      onToast("success", `Deleted "${blog.title}".`);
    } catch {
      onToast("error", "Network error deleting blog post.");
    }
  };

  const publishedCount = blogs.filter((b) => b.status === "PUBLISHED").length;

  return (
    <section className="space-y-6">
      {/* Header & Add Button */}
      <div className="bg-white rounded-2xl border border-[#E6E4DF] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#532C8C]">
            <BookOpen className="w-4 h-4" />
            <span>Blog &amp; Knowledge Centre Management</span>
          </div>
          <p className="text-xs text-[#525563] mt-1">
            {blogs.length} total articles · {publishedCount} published. Changes sync directly with Neon PostgreSQL and{" "}
            <Link href="/blog" target="_blank" className="underline font-semibold text-[#0077C0]">
              /blog
            </Link>
            .
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="px-5 py-3 rounded-xl bg-[#532C8C] hover:bg-[#F36F21] text-white font-extrabold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition shadow-md cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Blog Article</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3 bg-white p-4 rounded-2xl border border-[#E6E4DF]">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles by title, category, author, or content..."
            className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="p-2.5 text-xs rounded-xl border border-[#D1D5DB] bg-white font-medium"
        >
          <option value="ALL">All Categories</option>
          {Array.from(
            new Set([
              ...DEFAULT_BLOG_CATEGORIES,
              ...blogs.map((b) => b.category),
            ])
          ).map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="p-2.5 text-xs rounded-xl border border-[#D1D5DB] bg-white font-medium"
        >
          <option value="ALL">All Statuses</option>
          <option value="PUBLISHED">Published</option>
          <option value="DRAFT">Draft</option>
          <option value="ARCHIVED">Archived</option>
        </select>
      </div>

      {/* Articles Grid */}
      {filteredBlogs.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E6E4DF] p-12 text-center text-sm text-[#525563]">
          No blog articles match your current filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredBlogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-2xl border border-[#E6E4DF] overflow-hidden flex flex-col justify-between shadow-sm"
            >
              <div>
                {blog.imageUrl && (
                  <div className="h-40 bg-[#FAF9F7] border-b border-[#E6E4DF] relative overflow-hidden">
                    <img
                      src={blog.imageUrl}
                      alt={blog.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono font-bold uppercase tracking-wider">
                    <span className="px-2 py-0.5 rounded bg-[#F5F0FC] text-[#532C8C]">
                      {blog.category}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full border ${
                        blog.status === "PUBLISHED"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : blog.status === "DRAFT"
                          ? "bg-amber-50 text-amber-700 border-amber-200"
                          : "bg-gray-100 text-gray-600 border-gray-200"
                      }`}
                    >
                      {blog.status}
                    </span>
                  </div>

                  <h3 className="font-bold text-sm text-[#0D0E14] line-clamp-2 leading-snug">
                    {blog.title}
                  </h3>

                  <p className="text-xs text-[#525563] line-clamp-3 leading-relaxed">
                    {blog.excerpt || "No summary provided."}
                  </p>

                  <div className="pt-2 border-t border-[#F0F0F0] flex items-center justify-between text-[11px] text-[#525563]">
                    <span className="inline-flex items-center gap-1">
                      <User className="w-3 h-3" /> {blog.author}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {blog.readTime}
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-4 py-3 border-t border-[#E6E4DF] flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEditModal(blog)}
                  className="flex-1 py-2 px-3 rounded-lg bg-[#532C8C] hover:bg-[#36195E] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit Article</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleToggleStatus(blog)}
                  className="p-2 rounded-lg border border-[#E6E4DF] text-[#525563] hover:text-[#0D0E14] hover:bg-gray-50 transition cursor-pointer"
                  title={
                    blog.status === "PUBLISHED"
                      ? "Move to Draft"
                      : "Publish Article"
                  }
                >
                  {blog.status === "PUBLISHED" ? (
                    <Eye className="w-3.5 h-3.5" />
                  ) : (
                    <EyeOff className="w-3.5 h-3.5" />
                  )}
                </button>

                {blog.status === "PUBLISHED" && (
                  <Link
                    href={`/blog/${blog.slug}`}
                    target="_blank"
                    className="p-2 rounded-lg border border-[#E6E4DF] text-[#525563] hover:text-[#0077C0] hover:bg-gray-50 transition"
                    title="View Published Article"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                )}

                <button
                  type="button"
                  onClick={() => handleDelete(blog)}
                  className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 transition cursor-pointer"
                  title="Delete Article"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Blog Modal */}
      {modalOpen && (
        <div
          onClick={closeModal}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl border border-[#E6E4DF] max-w-3xl w-full shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
          >
            <div className="px-6 py-4 border-b border-[#E6E4DF] flex items-center justify-between bg-[#FAF9F7]">
              <div>
                <h3 className="font-display text-lg font-extrabold text-[#0D0E14]">
                  {editingBlog ? `Edit Article` : "Create New Blog Article"}
                </h3>
                <p className="text-[11px] text-[#525563]">
                  Manage article title, category, summary, full content, status, and optional cover image.
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="p-1.5 rounded-lg hover:bg-gray-200 text-gray-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-6 space-y-5 overflow-y-auto text-xs"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block font-bold text-[#272935] mb-1">
                    Article Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, title: e.target.value }))
                    }
                    placeholder="e.g. How to Select 2K Clearcoats for High Gloss"
                    className="w-full p-2.5 rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#272935] mb-1">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, category: e.target.value }))
                    }
                    className="w-full p-2.5 rounded-xl border border-[#D1D5DB] bg-white focus:outline-none focus:border-[#532C8C]"
                  >
                    {Array.from(
                      new Set(
                        [...DEFAULT_BLOG_CATEGORIES, form.category].filter(Boolean)
                      )
                    ).map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#272935] mb-1">
                    Publish Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        status: e.target.value as BlogStatus,
                      }))
                    }
                    className="w-full p-2.5 rounded-xl border border-[#D1D5DB] bg-white focus:outline-none focus:border-[#532C8C]"
                  >
                    <option value="PUBLISHED">Published (Visible on /blog)</option>
                    <option value="DRAFT">Draft (Hidden)</option>
                    <option value="ARCHIVED">Archived</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#272935] mb-1">
                    Author
                  </label>
                  <input
                    type="text"
                    value={form.author}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, author: e.target.value }))
                    }
                    placeholder="e.g. Technical Team"
                    className="w-full p-2.5 rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#272935] mb-1">
                    Read Time
                  </label>
                  <input
                    type="text"
                    value={form.readTime}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, readTime: e.target.value }))
                    }
                    placeholder="e.g. 5 min read"
                    className="w-full p-2.5 rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-bold text-[#272935] mb-1">
                    URL Slug (auto if blank)
                  </label>
                  <input
                    type="text"
                    value={form.slug}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, slug: e.target.value }))
                    }
                    placeholder="e.g. 2k-clearcoat-guide"
                    className="w-full p-2.5 rounded-xl border border-[#D1D5DB] font-mono focus:outline-none focus:border-[#532C8C]"
                  />
                </div>
              </div>

              {/* Cover Image */}
              <div className="space-y-2">
                <label className="block font-bold text-[#272935]">
                  Featured Cover Image (Optional)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <div className="sm:col-span-4 h-28 rounded-xl border border-dashed border-[#D1D5DB] bg-[#FAF9F7] flex items-center justify-center overflow-hidden p-2">
                    {form.removeImage ? (
                      <span className="text-[11px] text-red-500 font-semibold">
                        Will be removed
                      </span>
                    ) : pickedPreview || form.imageUrl ? (
                      <img
                        src={pickedPreview || form.imageUrl}
                        alt="Cover preview"
                        className="max-h-full max-w-full object-contain"
                      />
                    ) : (
                      <span className="text-[11px] text-gray-400">
                        No cover image
                      </span>
                    )}
                  </div>
                  <div className="sm:col-span-8 space-y-2">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="px-3 py-2 rounded-lg bg-[#0077C0] hover:bg-[#005B94] text-white font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Cover Image</span>
                      </button>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/avif,image/gif"
                        onChange={(e) =>
                          handleFilePick(e.target.files?.[0] || null)
                        }
                        className="hidden"
                      />
                      {(form.imageUrl || pickedFile) && !form.removeImage && (
                        <button
                          type="button"
                          onClick={() => {
                            handleFilePick(null);
                            setForm((prev) => ({
                              ...prev,
                              imageUrl: "",
                              removeImage: true,
                            }));
                          }}
                          className="px-3 py-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 font-bold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <ImageOff className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      value={form.imageUrl}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          imageUrl: e.target.value,
                          removeImage: false,
                        }))
                      }
                      placeholder="Or paste image URL (https://...)"
                      className="w-full p-2.5 rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#272935] mb-1">
                  Short Excerpt (Card Summary)
                </label>
                <textarea
                  rows={2}
                  value={form.excerpt}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, excerpt: e.target.value }))
                  }
                  placeholder="Brief 1-2 sentence summary displayed on the /blog listing card..."
                  className="w-full p-2.5 rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#272935] mb-1">
                  Full Article Content *
                </label>
                <textarea
                  rows={8}
                  required
                  value={form.content}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, content: e.target.value }))
                  }
                  placeholder="Write the full technical article..."
                  className="w-full p-2.5 rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C] leading-relaxed"
                />
              </div>

              <div className="pt-4 border-t border-[#E6E4DF] flex justify-end gap-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2.5 rounded-xl border border-[#E6E4DF] font-bold text-[#525563] hover:bg-gray-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-xl bg-[#532C8C] hover:bg-[#F36F21] disabled:opacity-60 text-white font-extrabold uppercase tracking-wider inline-flex items-center gap-2 transition cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>
                    {saving
                      ? "Saving..."
                      : editingBlog
                      ? "Update Article"
                      : "Publish Article"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
