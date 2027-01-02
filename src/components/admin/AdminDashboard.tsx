"use client";

import { useState, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  LogOut,
  RefreshCw,
  ExternalLink,
  Search,
  Trash2,
  Upload,
  ImageIcon,
  Inbox,
  CheckCircle2,
  AlertTriangle,
  Pencil,
  X,
  Phone,
  Mail,
  Building2,
  MapPin,
  FileText,
  Save,
  ImageOff,
  Package,
  BookOpen,
} from "lucide-react";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { ProductManager } from "@/components/admin/ProductManager";
import { BlogManager } from "@/components/admin/BlogManager";
import type {
  EnquiryRecord,
  EnquiryStatus,
  AdminGalleryItem,
} from "@/lib/admin-store";
import type { ManagedProduct } from "@/lib/product-store";
import type { ManagedBlog } from "@/lib/blog-store";

interface AdminDashboardProps {
  adminEmail: string;
  initialEnquiries: EnquiryRecord[];
  initialGallery: AdminGalleryItem[];
  initialProducts: ManagedProduct[];
  initialBlogs?: ManagedBlog[];
  imageKitConfigured: boolean;
  defaultTab?: "products" | "blogs" | "enquiries" | "gallery";
}

const STATUS_OPTIONS: EnquiryStatus[] = [
  "NEW",
  "CONTACTED",
  "IN_PROGRESS",
  "CONVERTED",
  "REJECTED",
];

const STATUS_STYLES: Record<EnquiryStatus, string> = {
  NEW: "bg-blue-50 text-blue-700 border-blue-200",
  CONTACTED: "bg-amber-50 text-amber-700 border-amber-200",
  IN_PROGRESS: "bg-purple-50 text-purple-700 border-purple-200",
  CONVERTED: "bg-emerald-50 text-emerald-700 border-emerald-200",
  REJECTED: "bg-red-50 text-red-700 border-red-200",
};

const SOURCE_LABELS: Record<string, string> = {
  quote: "Quote Form",
  contact: "Contact Form",
  "colour-matching": "Colour Matching",
};

const GALLERY_CATEGORIES = [
  "Automotive Paints",
  "Automotive Refinish",
  "Industrial Paints",
  "Abrasives & Sanding",
  "Polishing & Finishing",
  "Paint Accessories",
  "Products",
];

export function AdminDashboard({
  adminEmail,
  initialEnquiries,
  initialGallery,
  initialProducts,
  initialBlogs = [],
  imageKitConfigured: initialIkConfigured,
  defaultTab = "products",
}: AdminDashboardProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<
    "products" | "blogs" | "enquiries" | "gallery"
  >(defaultTab);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>(initialEnquiries);
  const [gallery, setGallery] = useState<AdminGalleryItem[]>(initialGallery);
  const [products, setProducts] = useState<ManagedProduct[]>(initialProducts);
  const [blogs, setBlogs] = useState<ManagedBlog[]>(initialBlogs);
  const [imageKitConfigured, setImageKitConfigured] =
    useState(initialIkConfigured);

  // Toast message
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  // Enquiry filters & notes draft
  const [enquiryQuery, setEnquiryQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [sourceFilter, setSourceFilter] = useState("ALL");
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});

  // Add new gallery image form
  const addFileInputRef = useRef<HTMLInputElement>(null);
  const [newTitle, setNewTitle] = useState("");
  const [newBrand, setNewBrand] = useState("");
  const [newCategory, setNewCategory] = useState("Products");
  const [newDescription, setNewDescription] = useState("");
  const [newImageUrl, setNewImageUrl] = useState("");
  const [newFile, setNewFile] = useState<File | null>(null);
  const [newFilePreview, setNewFilePreview] = useState<string>("");
  const [uploading, setUploading] = useState(false);

  // Edit / replace gallery image modal
  const editFileInputRef = useRef<HTMLInputElement>(null);
  const [editingItem, setEditingItem] = useState<AdminGalleryItem | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editBrand, setEditBrand] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editImageUrl, setEditImageUrl] = useState("");
  const [editFile, setEditFile] = useState<File | null>(null);
  const [editFilePreview, setEditFilePreview] = useState("");
  const [removeOnlyImage, setRemoveOnlyImage] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);

  const showToast = (type: "success" | "error", text: string) => {
    setFeedback({ type, text });
    window.setTimeout(() => {
      setFeedback((prev) => (prev?.text === text ? null : prev));
    }, 4000);
  };

  const refreshAll = async () => {
    setRefreshing(true);
    try {
      const [enqRes, galRes, prodRes, blogRes] = await Promise.all([
        fetch("/api/admin/enquiries"),
        fetch("/api/admin/gallery"),
        fetch("/api/admin/products"),
        fetch("/api/admin/blogs"),
      ]);
      if (
        enqRes.status === 401 ||
        galRes.status === 401 ||
        prodRes.status === 401 ||
        blogRes.status === 401
      ) {
        router.push("/admin/login");
        return;
      }
      const enqJson = await enqRes.json();
      const galJson = await galRes.json();
      const prodJson = await prodRes.json();
      const blogJson = await blogRes.json();
      if (enqJson.success) setEnquiries(enqJson.data);
      if (galJson.success) {
        setGallery(galJson.data.items);
        setImageKitConfigured(galJson.data.imageKitConfigured);
      }
      if (prodJson.success) {
        setProducts(prodJson.data.items);
      }
      if (blogJson.success) {
        setBlogs(blogJson.data);
      }
      showToast("success", "Data refreshed.");
    } catch {
      showToast("error", "Failed to refresh data.");
    } finally {
      setRefreshing(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  // ---------- ENQUIRY ACTIONS ----------

  const filteredEnquiries = useMemo(() => {
    const q = enquiryQuery.trim().toLowerCase();
    return enquiries.filter((item) => {
      if (statusFilter !== "ALL" && item.status !== statusFilter) return false;
      if (sourceFilter !== "ALL" && item.source !== sourceFilter) return false;
      if (!q) return true;
      return [
        item.name,
        item.mobile,
        item.email,
        item.company,
        item.city,
        item.category,
        item.product,
        item.subject,
        item.message,
        item.vehicle,
        item.shadeCode,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [enquiries, enquiryQuery, statusFilter, sourceFilter]);

  const handleStatusChange = async (id: string, status: EnquiryStatus) => {
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        showToast("error", json.message || "Could not update status.");
        return;
      }
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? json.data : item))
      );
      showToast("success", "Enquiry status updated.");
    } catch {
      showToast("error", "Network error updating status.");
    }
  };

  const handleSaveNotes = async (id: string) => {
    const internalNotes = notesDraft[id];
    if (internalNotes === undefined) return;
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ internalNotes }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        showToast("error", json.message || "Could not save note.");
        return;
      }
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? json.data : item))
      );
      showToast("success", "Internal note saved.");
    } catch {
      showToast("error", "Network error saving note.");
    }
  };

  const handleDeleteEnquiry = async (id: string, name: string) => {
    if (!window.confirm(`Delete enquiry from "${name}"?`)) return;
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        showToast("error", json.message || "Could not delete enquiry.");
        return;
      }
      setEnquiries((prev) => prev.filter((item) => item.id !== id));
      showToast("success", "Enquiry deleted.");
    } catch {
      showToast("error", "Network error deleting enquiry.");
    }
  };

  // ---------- GALLERY ACTIONS ----------

  const handleNewFilePick = (file: File | null) => {
    if (newFilePreview) URL.revokeObjectURL(newFilePreview);
    setNewFile(file);
    setNewFilePreview(file ? URL.createObjectURL(file) : "");
  };

  const handleAddGalleryItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      showToast("error", "Please enter a title.");
      return;
    }
    if (!newFile && !newImageUrl.trim()) {
      showToast("error", "Please choose an image file or enter an image URL.");
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("title", newTitle.trim());
      formData.append("brand", newBrand.trim());
      formData.append("category", newCategory.trim() || "Products");
      formData.append("description", newDescription.trim());
      if (newFile) {
        formData.append("file", newFile);
      } else if (newImageUrl.trim()) {
        formData.append("imageUrl", newImageUrl.trim());
      }

      const res = await fetch("/api/admin/gallery", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        showToast("error", json.message || "Failed to add image.");
        return;
      }

      setGallery((prev) => [json.data, ...prev]);
      setNewTitle("");
      setNewBrand("");
      setNewDescription("");
      setNewImageUrl("");
      handleNewFilePick(null);
      if (addFileInputRef.current) addFileInputRef.current.value = "";
      showToast(
        "success",
        json.data.storageProvider === "imagekit"
          ? "Image uploaded to ImageKit."
          : "Image added to gallery."
      );
    } catch {
      showToast("error", "Network error uploading image.");
    } finally {
      setUploading(false);
    }
  };

  const openEditModal = (item: AdminGalleryItem) => {
    setEditingItem(item);
    setEditTitle(item.title);
    setEditBrand(item.brand);
    setEditCategory(item.category);
    setEditDescription(item.description);
    setEditImageUrl(item.imageUrl);
    if (editFilePreview) URL.revokeObjectURL(editFilePreview);
    setEditFile(null);
    setEditFilePreview("");
    setRemoveOnlyImage(false);
  };

  const closeEditModal = () => {
    if (editFilePreview) URL.revokeObjectURL(editFilePreview);
    setEditingItem(null);
    setEditFile(null);
    setEditFilePreview("");
    setRemoveOnlyImage(false);
  };

  const handleEditFilePick = (file: File | null) => {
    if (editFilePreview) URL.revokeObjectURL(editFilePreview);
    setEditFile(file);
    setEditFilePreview(file ? URL.createObjectURL(file) : "");
    if (file) setRemoveOnlyImage(false);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;
    setSavingEdit(true);

    try {
      const formData = new FormData();
      formData.append("title", editTitle.trim());
      formData.append("brand", editBrand.trim());
      formData.append("category", editCategory.trim() || "Products");
      formData.append("description", editDescription.trim());

      if (editFile) {
        formData.append("file", editFile);
      } else if (removeOnlyImage) {
        formData.append("removeImage", "true");
      } else if (editImageUrl.trim() !== editingItem.imageUrl) {
        formData.append("imageUrl", editImageUrl.trim());
      }

      const res = await fetch(`/api/admin/gallery/${editingItem.id}`, {
        method: "PUT",
        body: formData,
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        showToast("error", json.message || "Failed to update item.");
        return;
      }

      setGallery((prev) =>
        prev.map((item) => (item.id === editingItem.id ? json.data : item))
      );
      closeEditModal();
      showToast("success", "Image and description updated.");
    } catch {
      showToast("error", "Network error updating item.");
    } finally {
      setSavingEdit(false);
    }
  };

  const handleDeleteGalleryItem = async (item: AdminGalleryItem) => {
    if (!window.confirm(`Delete "${item.title}" from the gallery?`)) return;
    try {
      const res = await fetch(`/api/admin/gallery/${item.id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        showToast("error", json.message || "Failed to delete item.");
        return;
      }
      setGallery((prev) => prev.filter((x) => x.id !== item.id));
      showToast("success", "Gallery item deleted.");
    } catch {
      showToast("error", "Network error deleting item.");
    }
  };

  const newCount = enquiries.filter((e) => e.status === "NEW").length;
  const quoteCount = enquiries.filter((e) => e.source === "quote").length;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7] text-[#0D0E14]">
      <div className="h-[3px] w-full tcg-spectrum-bar" />

      {/* Top Admin Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E6E4DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <Link href="/" className="shrink-0">
              <BrandLogo className="h-11 w-auto" width={140} height={60} />
            </Link>
            <div className="hidden sm:block border-l border-[#E6E4DF] pl-4">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#532C8C]">
                Admin Dashboard
              </div>
              <div className="text-[11px] text-[#525563]">
                Signed in as <strong className="text-[#0D0E14]">{adminEmail}</strong>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab("blogs")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                activeTab === "blogs"
                  ? "bg-[#532C8C] text-white shadow-sm"
                  : "border border-[#E6E4DF] bg-white hover:bg-[#FAF9F7] text-[#532C8C]"
              }`}
              title="Manage Blog Articles"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Blog ({blogs.length})</span>
            </button>

            <button
              type="button"
              onClick={refreshAll}
              disabled={refreshing}
              className="p-2.5 rounded-xl border border-[#E6E4DF] bg-white hover:bg-[#FAF9F7] text-[#525563] hover:text-[#0D0E14] transition cursor-pointer"
              title="Refresh Data"
            >
              <RefreshCw
                className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`}
              />
            </button>

            <Link
              href="/gallery"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E6E4DF] bg-white hover:bg-[#FAF9F7] text-xs font-bold text-[#0D0E14] transition"
            >
              <span>View Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0D0E14] hover:bg-[#E1251B] text-white text-xs font-bold transition cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-8">
        {/* Toast Feedback */}
        {feedback && (
          <div
            className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl shadow-xl border text-xs font-bold flex items-center gap-2 ${
              feedback.type === "success"
                ? "bg-emerald-600 text-white border-emerald-700"
                : "bg-red-600 text-white border-red-700"
            }`}
          >
            {feedback.type === "success" ? (
              <CheckCircle2 className="w-4 h-4" />
            ) : (
              <AlertTriangle className="w-4 h-4" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        {/* KPI Cards */}
        <section className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="p-5 rounded-2xl bg-white border border-[#E6E4DF] shadow-sm">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#532C8C]">
              Total Products
            </span>
            <div className="font-display text-3xl font-extrabold text-[#532C8C] mt-1">
              {products.length}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab("blogs")}
            className="p-5 rounded-2xl bg-white border border-[#E6E4DF] hover:border-[#532C8C] shadow-sm text-left transition cursor-pointer"
          >
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#532C8C]">
              Blog Articles
            </span>
            <div className="font-display text-3xl font-extrabold text-[#532C8C] mt-1">
              {blogs.length}
            </div>
          </button>
          <div className="p-5 rounded-2xl bg-white border border-[#E6E4DF] shadow-sm">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#525563]">
              Total Enquiries
            </span>
            <div className="font-display text-3xl font-extrabold text-[#0D0E14] mt-1">
              {enquiries.length}
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-[#E6E4DF] shadow-sm">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0077C0]">
              New Enquiries
            </span>
            <div className="font-display text-3xl font-extrabold text-[#0077C0] mt-1">
              {newCount}
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-[#E6E4DF] shadow-sm">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#F36F21]">
              Gallery Images
            </span>
            <div className="font-display text-3xl font-extrabold text-[#F36F21] mt-1">
              {gallery.length}
            </div>
          </div>
        </section>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#E6E4DF] pb-3">
          <button
            type="button"
            onClick={() => setActiveTab("products")}
            className={`px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-2 transition cursor-pointer ${
              activeTab === "products"
                ? "bg-[#0077C0] text-white shadow-md"
                : "bg-white border border-[#E6E4DF] text-[#525563] hover:text-[#0D0E14]"
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Products &amp; Details ({products.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("blogs")}
            className={`px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-2 transition cursor-pointer ${
              activeTab === "blogs"
                ? "bg-[#532C8C] text-white shadow-md"
                : "bg-white border border-[#E6E4DF] text-[#525563] hover:text-[#0D0E14]"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Blog Articles ({blogs.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("enquiries")}
            className={`px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-2 transition cursor-pointer ${
              activeTab === "enquiries"
                ? "bg-[#532C8C] text-white shadow-md"
                : "bg-white border border-[#E6E4DF] text-[#525563] hover:text-[#0D0E14]"
            }`}
          >
            <Inbox className="w-4 h-4" />
            <span>Customer Enquiries ({enquiries.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("gallery")}
            className={`px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-2 transition cursor-pointer ${
              activeTab === "gallery"
                ? "bg-[#F36F21] text-white shadow-md"
                : "bg-white border border-[#E6E4DF] text-[#525563] hover:text-[#0D0E14]"
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>Images &amp; Descriptions ({gallery.length})</span>
          </button>
        </div>

        {/* TAB 0: PRODUCT DETAIL MANAGEMENT */}
        {activeTab === "products" && (
          <ProductManager
            products={products}
            onProductsChange={setProducts}
            onToast={showToast}
          />
        )}

        {/* TAB 1: BLOG MANAGEMENT */}
        {activeTab === "blogs" && (
          <BlogManager
            blogs={blogs}
            onBlogsChange={setBlogs}
            onToast={showToast}
          />
        )}

        {/* TAB 1: CUSTOMER ENQUIRIES */}
        {activeTab === "enquiries" && (
          <section className="space-y-5">
            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-3 bg-white p-4 rounded-2xl border border-[#E6E4DF]">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={enquiryQuery}
                  onChange={(e) => setEnquiryQuery(e.target.value)}
                  placeholder="Search customer name, mobile, product, city, or message..."
                  className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                />
              </div>

              <select
                value={sourceFilter}
                onChange={(e) => setSourceFilter(e.target.value)}
                className="p-2.5 text-xs rounded-xl border border-[#D1D5DB] bg-white font-medium"
              >
                <option value="ALL">All Forms</option>
                <option value="quote">Quote Form</option>
                <option value="contact">Contact Form</option>
                <option value="colour-matching">Colour Matching</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="p-2.5 text-xs rounded-xl border border-[#D1D5DB] bg-white font-medium"
              >
                <option value="ALL">All Statuses</option>
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s.replace("_", " ")}
                  </option>
                ))}
              </select>
            </div>

            {filteredEnquiries.length === 0 ? (
              <div className="bg-white rounded-2xl border-2 border-dashed border-[#E6E4DF] p-12 text-center space-y-2">
                <Inbox className="w-10 h-10 text-gray-300 mx-auto" />
                <h3 className="text-base font-bold text-[#0D0E14]">
                  No customer enquiries yet
                </h3>
                <p className="text-xs text-[#525563] max-w-md mx-auto">
                  Submissions from the <strong>Request a Quote</strong>,{" "}
                  <strong>Contact Us</strong>, and{" "}
                  <strong>Colour Matching</strong> forms will appear here automatically.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredEnquiries.map((item) => {
                  const noteValue =
                    notesDraft[item.id] !== undefined
                      ? notesDraft[item.id]
                      : item.internalNotes;
                  return (
                    <div
                      key={item.id}
                      className="bg-white rounded-2xl border border-[#E6E4DF] p-5 sm:p-6 shadow-sm space-y-4"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                        <div className="space-y-2 min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border ${STATUS_STYLES[item.status]}`}
                            >
                              {item.status.replace("_", " ")}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#F5F0FC] text-[#532C8C] border border-[#532C8C]/20">
                              {SOURCE_LABELS[item.source] || item.source}
                            </span>
                            {item.isBulk && (
                              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#FFF6F0] text-[#F36F21] border border-[#F36F21]/30">
                                BULK ORDER
                              </span>
                            )}
                            <span className="text-[11px] font-mono text-gray-500">
                              {new Date(item.createdAt).toLocaleString("en-IN", {
                                dateStyle: "medium",
                                timeStyle: "short",
                              })}
                            </span>
                          </div>

                          <h3 className="text-lg font-extrabold text-[#0D0E14]">
                            {item.name}
                          </h3>

                          <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#525563]">
                            <a
                              href={`tel:${item.mobile}`}
                              className="inline-flex items-center gap-1.5 hover:text-[#0077C0] font-semibold text-[#0D0E14]"
                            >
                              <Phone className="w-3.5 h-3.5 text-[#0077C0]" />
                              {item.mobile}
                            </a>
                            {item.email && (
                              <a
                                href={`mailto:${item.email}`}
                                className="inline-flex items-center gap-1.5 hover:text-[#532C8C]"
                              >
                                <Mail className="w-3.5 h-3.5 text-[#532C8C]" />
                                {item.email}
                              </a>
                            )}
                            {item.company && (
                              <span className="inline-flex items-center gap-1.5">
                                <Building2 className="w-3.5 h-3.5 text-gray-400" />
                                {item.company}
                              </span>
                            )}
                            {item.city && (
                              <span className="inline-flex items-center gap-1.5">
                                <MapPin className="w-3.5 h-3.5 text-[#F36F21]" />
                                {item.city}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <select
                            value={item.status}
                            onChange={(e) =>
                              handleStatusChange(
                                item.id,
                                e.target.value as EnquiryStatus
                              )
                            }
                            aria-label={`Update status for ${item.name}`}
                            className="px-3 py-2 text-xs rounded-xl border border-[#D1D5DB] bg-white font-semibold"
                          >
                            {STATUS_OPTIONS.map((s) => (
                              <option key={s} value={s}>
                                {s.replace("_", " ")}
                              </option>
                            ))}
                          </select>

                          <button
                            type="button"
                            onClick={() => handleDeleteEnquiry(item.id, item.name)}
                            className="p-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 transition cursor-pointer"
                            title="Delete Enquiry"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Product / Purpose Details */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-[#FAF9F7] p-4 rounded-xl border border-[#E6E4DF] text-xs">
                        {item.product && (
                          <div>
                            <span className="block text-[10px] font-mono uppercase text-gray-500">
                              Product Name
                            </span>
                            <strong className="text-[#0D0E14]">
                              {item.product}
                            </strong>
                          </div>
                        )}
                        {(item.category || item.subject) && (
                          <div>
                            <span className="block text-[10px] font-mono uppercase text-gray-500">
                              Category / Purpose
                            </span>
                            <strong className="text-[#0D0E14]">
                              {item.category || item.subject}
                            </strong>
                          </div>
                        )}
                        {item.vehicle && (
                          <div>
                            <span className="block text-[10px] font-mono uppercase text-gray-500">
                              Vehicle
                            </span>
                            <strong className="text-[#0D0E14]">
                              {item.vehicle}
                            </strong>
                          </div>
                        )}
                        {item.shadeCode && (
                          <div>
                            <span className="block text-[10px] font-mono uppercase text-gray-500">
                              Shade Code
                            </span>
                            <strong className="text-[#0D0E14]">
                              {item.shadeCode}
                            </strong>
                          </div>
                        )}
                        {item.quantity && (
                          <div>
                            <span className="block text-[10px] font-mono uppercase text-gray-500">
                              Quantity
                            </span>
                            <strong className="text-[#0D0E14]">
                              {item.quantity}
                            </strong>
                          </div>
                        )}
                        {item.message && (
                          <div className="sm:col-span-2 lg:col-span-4 pt-2 border-t border-[#E6E4DF]/80">
                            <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase text-gray-500 mb-1">
                              <FileText className="w-3 h-3" />
                              Requirement / Message
                            </span>
                            <p className="text-[#272935] leading-relaxed whitespace-pre-wrap">
                              {item.message}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Internal Notes */}
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={noteValue}
                          onChange={(e) =>
                            setNotesDraft((prev) => ({
                              ...prev,
                              [item.id]: e.target.value,
                            }))
                          }
                          placeholder="Add internal follow-up note..."
                          className="flex-1 px-3 py-2 text-xs rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveNotes(item.id)}
                          className="px-4 py-2 rounded-xl bg-[#0D0E14] hover:bg-[#532C8C] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition cursor-pointer shrink-0"
                        >
                          <Save className="w-3.5 h-3.5" />
                          <span>Save Note</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* TAB 2: IMAGES & DESCRIPTIONS (IMAGEKIT) */}
        {activeTab === "gallery" && (
          <section className="space-y-8">
            {/* Add New Image Card */}
            <form
              onSubmit={handleAddGalleryItem}
              className="bg-white rounded-2xl border border-[#E6E4DF] p-6 shadow-sm space-y-5"
            >
              <div className="flex items-center gap-2 pb-3 border-b border-[#E6E4DF]">
                <Upload className="w-5 h-5 text-[#F36F21]" />
                <h2 className="font-display text-lg font-extrabold text-[#0D0E14]">
                  Upload / Add New Image
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* File Upload / Preview */}
                <div className="lg:col-span-4 space-y-3">
                  <label className="block text-xs font-bold text-[#272935]">
                    Image File (PNG, JPG, WebP, max 5 MB)
                  </label>
                  <div
                    onClick={() => addFileInputRef.current?.click()}
                    className="h-44 rounded-xl border-2 border-dashed border-[#D1D5DB] hover:border-[#532C8C] bg-[#FAF9F7] flex flex-col items-center justify-center p-3 text-center cursor-pointer transition overflow-hidden"
                  >
                    {newFilePreview || newImageUrl.trim() ? (
                      <img
                        src={newFilePreview || newImageUrl.trim()}
                        alt="Preview"
                        className="max-h-full max-w-full object-contain"
                      />
                    ) : (
                      <>
                        <Upload className="w-7 h-7 text-gray-400 mb-2" />
                        <span className="text-xs font-semibold text-[#525563]">
                          Click to choose an image
                        </span>
                      </>
                    )}
                  </div>
                  <input
                    ref={addFileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/avif,image/gif"
                    onChange={(e) =>
                      handleNewFilePick(e.target.files?.[0] || null)
                    }
                    className="hidden"
                  />
                  {newFile && (
                    <div className="flex items-center justify-between text-[11px] text-[#525563]">
                      <span className="truncate">{newFile.name}</span>
                      <button
                        type="button"
                        onClick={() => {
                          handleNewFilePick(null);
                          if (addFileInputRef.current)
                            addFileInputRef.current.value = "";
                        }}
                        className="text-red-600 font-bold hover:underline cursor-pointer shrink-0 ml-2"
                      >
                        Clear
                      </button>
                    </div>
                  )}
                  <input
                    type="text"
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    placeholder="Or paste ImageKit / image URL..."
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                  />
                </div>

                {/* Metadata Inputs */}
                <div className="lg:col-span-8 space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-[#272935] mb-1.5">
                        Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        placeholder="e.g. 3M Cubitron II Abrasive Disc"
                        className="w-full p-3 rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#272935] mb-1.5">
                        Brand
                      </label>
                      <input
                        type="text"
                        value={newBrand}
                        onChange={(e) => setNewBrand(e.target.value)}
                        placeholder="e.g. 3M, Norton, Esdee, Greenovoc"
                        className="w-full p-3 rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-[#272935] mb-1.5">
                      Category
                    </label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="w-full p-3 rounded-xl border border-[#D1D5DB] bg-white focus:outline-none focus:border-[#532C8C]"
                    >
                      {GALLERY_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-[#272935] mb-1.5">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      value={newDescription}
                      onChange={(e) => setNewDescription(e.target.value)}
                      placeholder="Add product or image description..."
                      className="w-full p-3 rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={uploading}
                    className="px-6 py-3 rounded-xl bg-[#F36F21] hover:bg-[#532C8C] disabled:opacity-60 text-white font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition shadow-md cursor-pointer"
                  >
                    <Upload className="w-4 h-4" />
                    <span>
                      {uploading ? "Uploading..." : "Add Image & Description"}
                    </span>
                  </button>
                </div>
              </div>
            </form>

            {/* Gallery Items Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {gallery.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-[#E6E4DF] overflow-hidden flex flex-col justify-between shadow-sm"
                >
                  <div>
                    <div className="h-48 bg-[#FAF9F7] border-b border-[#E6E4DF] p-4 relative flex items-center justify-center">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="max-h-full max-w-full object-contain"
                        />
                      ) : (
                        <div className="text-center text-gray-400 space-y-1">
                          <ImageOff className="w-8 h-8 mx-auto" />
                          <span className="text-[11px] block">Image removed</span>
                        </div>
                      )}
                      <span
                        className={`absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase ${
                          item.storageProvider === "imagekit"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        {item.storageProvider}
                      </span>
                    </div>

                    <div className="p-4 space-y-1.5">
                      <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#532C8C]">
                        {item.brand ? `${item.brand} · ` : ""}
                        {item.category}
                      </div>
                      <h3 className="font-bold text-sm text-[#0D0E14] line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#525563] line-clamp-3 leading-relaxed">
                        {item.description || "No description added."}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 py-3 border-t border-[#E6E4DF] flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEditModal(item)}
                      className="flex-1 py-2 px-3 rounded-lg bg-[#532C8C] hover:bg-[#36195E] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>Edit / Replace</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteGalleryItem(item)}
                      className="py-2 px-3 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold inline-flex items-center gap-1 transition cursor-pointer"
                      title="Delete Item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Edit / Replace Image Modal */}
      {editingItem && (
        <div
          onClick={closeEditModal}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl border border-[#E6E4DF] max-w-xl w-full shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            <div className="px-6 py-4 border-b border-[#E6E4DF] flex items-center justify-between">
              <h3 className="font-display text-lg font-extrabold text-[#0D0E14]">
                Edit Image &amp; Description
              </h3>
              <button
                type="button"
                onClick={closeEditModal}
                className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleSaveEdit}
              className="p-6 space-y-4 overflow-y-auto text-xs"
            >
              <div className="h-44 rounded-xl bg-[#FAF9F7] border border-[#E6E4DF] p-3 flex items-center justify-center relative">
                {removeOnlyImage ? (
                  <div className="text-center text-red-500 space-y-1">
                    <ImageOff className="w-8 h-8 mx-auto" />
                    <span className="text-xs font-semibold block">
                      Image will be removed on save
                    </span>
                  </div>
                ) : editFilePreview || editImageUrl ? (
                  <img
                    src={editFilePreview || editImageUrl}
                    alt={editTitle}
                    className="max-h-full max-w-full object-contain"
                  />
                ) : (
                  <div className="text-center text-gray-400 space-y-1">
                    <ImageOff className="w-8 h-8 mx-auto" />
                    <span className="text-xs block">No image</span>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => editFileInputRef.current?.click()}
                  className="px-3.5 py-2 rounded-lg bg-[#0077C0] hover:bg-[#005B94] text-white font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Replace Image File</span>
                </button>
                <input
                  ref={editFileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/avif,image/gif"
                  onChange={(e) =>
                    handleEditFilePick(e.target.files?.[0] || null)
                  }
                  className="hidden"
                />
                {(editingItem.imageUrl || editFile) && !removeOnlyImage && (
                  <button
                    type="button"
                    onClick={() => {
                      handleEditFilePick(null);
                      setEditImageUrl("");
                      setRemoveOnlyImage(true);
                    }}
                    className="px-3.5 py-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <ImageOff className="w-3.5 h-3.5" />
                    <span>Remove Image Only</span>
                  </button>
                )}
              </div>

              <div>
                <label className="block font-bold text-[#272935] mb-1">
                  Image URL
                </label>
                <input
                  type="text"
                  value={editImageUrl}
                  onChange={(e) => {
                    setEditImageUrl(e.target.value);
                    if (e.target.value.trim()) setRemoveOnlyImage(false);
                  }}
                  placeholder="https://ik.imagekit.io/..."
                  className="w-full p-2.5 rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#272935] mb-1">
                    Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#272935] mb-1">
                    Brand
                  </label>
                  <input
                    type="text"
                    value={editBrand}
                    onChange={(e) => setEditBrand(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#272935] mb-1">
                  Category
                </label>
                <select
                  value={editCategory}
                  onChange={(e) => setEditCategory(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#D1D5DB] bg-white focus:outline-none focus:border-[#532C8C]"
                >
                  {Array.from(
                    new Set([...GALLERY_CATEGORIES, editingItem.category])
                  ).map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-[#272935] mb-1">
                  Description
                </label>
                <textarea
                  rows={4}
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={closeEditModal}
                  className="px-4 py-2.5 rounded-xl border border-[#E6E4DF] font-bold text-[#525563] hover:bg-gray-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="px-5 py-2.5 rounded-xl bg-[#532C8C] hover:bg-[#F36F21] disabled:opacity-60 text-white font-extrabold uppercase tracking-wider cursor-pointer"
                >
                  {savingEdit ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
