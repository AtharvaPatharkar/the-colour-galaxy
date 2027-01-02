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
  Star,
  Eye,
  EyeOff,
  Package,
  ImageOff,
  Save,
  RotateCcw,
} from "lucide-react";
import type { ManagedProduct } from "@/lib/product-store";

interface ProductManagerProps {
  products: ManagedProduct[];
  onProductsChange: (products: ManagedProduct[]) => void;
  onToast: (type: "success" | "error", text: string) => void;
}

const BRAND_OPTIONS = [
  "3M",
  "Norton",
  "Esdee Paints",
  "Greenovoc",
  "PPG Asian Paints",
  "Asian Paints PPG",
  "Sigma",
];

const CATEGORY_OPTIONS = [
  "Automotive Paints",
  "Industrial Paints",
  "Automotive Refinish",
  "Abrasives & Sanding",
  "Polishing & Finishing",
  "Paint Accessories",
  "Colour Matching",
];

const STOCK_STATUS_OPTIONS = [
  "In Stock",
  "Enquiry Only",
  "Made to Order",
  "Out of Stock",
];

const STOCK_UNIT_OPTIONS = [
  "Unit",
  "Litre",
  "Kg",
  "Piece",
  "Box",
  "Carton",
  "Roll",
  "Sheet",
];

interface SpecRow {
  key: string;
  value: string;
}

interface ProductFormState {
  name: string;
  slug: string;
  sku: string;
  brand: string;
  category: string;
  subCategory: string;
  subtitle: string;
  priorityBadge: string;
  shortDescription: string;
  description: string;
  applicationsText: string;
  specs: SpecRow[];
  stockStatus: string;
  stockUnit: string;
  isFeatured: boolean;
  isActive: boolean;
  imageUrl: string;
  removeImage: boolean;
}

function emptyFormState(): ProductFormState {
  return {
    name: "",
    slug: "",
    sku: "",
    brand: "3M",
    category: "Automotive Paints",
    subCategory: "",
    subtitle: "",
    priorityBadge: "",
    shortDescription: "",
    description: "",
    applicationsText: "",
    specs: [{ key: "", value: "" }],
    stockStatus: "In Stock",
    stockUnit: "Unit",
    isFeatured: false,
    isActive: true,
    imageUrl: "",
    removeImage: false,
  };
}

function productToFormState(p: ManagedProduct): ProductFormState {
  const specEntries = Object.entries(p.specs || {}).map(([key, value]) => ({
    key,
    value,
  }));
  return {
    name: p.name,
    slug: p.slug,
    sku: p.sku || "",
    brand: p.brand,
    category: p.category,
    subCategory: p.subCategory || "",
    subtitle: p.subtitle || "",
    priorityBadge: p.priorityBadge || "",
    shortDescription: p.shortDescription || "",
    description: p.description || "",
    applicationsText: (p.applications || []).join(", "),
    specs: specEntries.length > 0 ? specEntries : [{ key: "", value: "" }],
    stockStatus: p.stockStatus || "In Stock",
    stockUnit: p.stockUnit || "Unit",
    isFeatured: Boolean(p.isFeatured),
    isActive: p.isActive !== false,
    imageUrl: p.image || "",
    removeImage: false,
  };
}

export function ProductManager({
  products,
  onProductsChange,
  onToast,
}: ProductManagerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [brandFilter, setBrandFilter] = useState("ALL");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  // Modal state for Add / Edit
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ManagedProduct | null>(
    null
  );
  const [form, setForm] = useState<ProductFormState>(emptyFormState);
  const [pickedFile, setPickedFile] = useState<File | null>(null);
  const [pickedFilePreview, setPickedFilePreview] = useState("");
  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (brandFilter !== "ALL" && p.brand !== brandFilter) return false;
      if (categoryFilter !== "ALL" && p.category !== categoryFilter) return false;
      if (statusFilter === "ACTIVE" && !p.isActive) return false;
      if (statusFilter === "HIDDEN" && p.isActive) return false;
      if (statusFilter === "FEATURED" && !p.isFeatured) return false;
      if (!q) return true;
      return [
        p.name,
        p.sku,
        p.slug,
        p.brand,
        p.category,
        p.subCategory,
        p.shortDescription,
        p.description,
        ...(p.applications || []),
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [products, searchQuery, brandFilter, categoryFilter, statusFilter]);

  const openAddModal = () => {
    if (pickedFilePreview) URL.revokeObjectURL(pickedFilePreview);
    setEditingProduct(null);
    setForm(emptyFormState());
    setPickedFile(null);
    setPickedFilePreview("");
    setModalOpen(true);
  };

  const openEditModal = (product: ManagedProduct) => {
    if (pickedFilePreview) URL.revokeObjectURL(pickedFilePreview);
    setEditingProduct(product);
    setForm(productToFormState(product));
    setPickedFile(null);
    setPickedFilePreview("");
    setModalOpen(true);
  };

  const closeModal = () => {
    if (pickedFilePreview) URL.revokeObjectURL(pickedFilePreview);
    setModalOpen(false);
    setEditingProduct(null);
    setPickedFile(null);
    setPickedFilePreview("");
  };

  const handleFilePick = (file: File | null) => {
    if (pickedFilePreview) URL.revokeObjectURL(pickedFilePreview);
    setPickedFile(file);
    setPickedFilePreview(file ? URL.createObjectURL(file) : "");
    if (file) {
      setForm((prev) => ({ ...prev, removeImage: false }));
    }
  };

  const handleSpecChange = (
    idx: number,
    field: "key" | "value",
    val: string
  ) => {
    setForm((prev) => {
      const next = [...prev.specs];
      next[idx] = { ...next[idx], [field]: val };
      return { ...prev, specs: next };
    });
  };

  const addSpecRow = () => {
    setForm((prev) => ({
      ...prev,
      specs: [...prev.specs, { key: "", value: "" }],
    }));
  };

  const removeSpecRow = (idx: number) => {
    setForm((prev) => {
      const next = prev.specs.filter((_, i) => i !== idx);
      return { ...prev, specs: next.length > 0 ? next : [{ key: "", value: "" }] };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      onToast("error", "Product name is required.");
      return;
    }

    setSaving(true);
    try {
      const specsRecord: Record<string, string> = {};
      for (const row of form.specs) {
        const k = row.key.trim();
        const v = row.value.trim();
        if (k && v) specsRecord[k] = v;
      }

      const fd = new FormData();
      fd.append("name", form.name.trim());
      if (form.slug.trim()) fd.append("slug", form.slug.trim());
      fd.append("sku", form.sku.trim());
      fd.append("brand", form.brand.trim());
      fd.append("category", form.category.trim());
      fd.append("subCategory", form.subCategory.trim());
      fd.append("subtitle", form.subtitle.trim());
      fd.append("priorityBadge", form.priorityBadge.trim());
      fd.append("shortDescription", form.shortDescription.trim());
      fd.append("description", form.description.trim());
      fd.append("applications", form.applicationsText);
      fd.append("specs", JSON.stringify(specsRecord));
      fd.append("stockStatus", form.stockStatus);
      fd.append("stockUnit", form.stockUnit);
      fd.append("isFeatured", String(form.isFeatured));
      fd.append("isActive", String(form.isActive));

      if (pickedFile) {
        fd.append("file", pickedFile);
      } else if (form.removeImage) {
        fd.append("removeImage", "true");
      } else if (
        form.imageUrl.trim() &&
        (!editingProduct || form.imageUrl.trim() !== editingProduct.image)
      ) {
        fd.append("imageUrl", form.imageUrl.trim());
      }

      const url = editingProduct
        ? `/api/admin/products/${editingProduct.id}`
        : "/api/admin/products";
      const method = editingProduct ? "PUT" : "POST";

      const res = await fetch(url, { method, body: fd });
      const json = await res.json();
      if (!res.ok || !json.success) {
        onToast("error", json.message || "Could not save product.");
        return;
      }

      const saved: ManagedProduct = json.data;
      if (editingProduct) {
        onProductsChange(
          products.map((p) => (p.id === saved.id ? saved : p))
        );
        onToast("success", `Updated "${saved.name}".`);
      } else {
        onProductsChange([saved, ...products]);
        onToast("success", `Added "${saved.name}" to catalogue.`);
      }
      closeModal();
    } catch {
      onToast("error", "Network error saving product.");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (product: ManagedProduct) => {
    try {
      const fd = new FormData();
      fd.append("isActive", String(!product.isActive));
      const res = await fetch(`/api/admin/products/${product.id}`, {
        method: "PATCH",
        body: fd,
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        onToast("error", json.message || "Could not update visibility.");
        return;
      }
      onProductsChange(
        products.map((p) => (p.id === product.id ? json.data : p))
      );
      onToast(
        "success",
        json.data.isActive
          ? `"${product.name}" is now visible.`
          : `"${product.name}" hidden from storefront.`
      );
    } catch {
      onToast("error", "Network error updating product.");
    }
  };

  const handleDelete = async (product: ManagedProduct) => {
    if (
      !window.confirm(
        `Permanently delete "${product.name}" from the database? This cannot be undone.`
      )
    ) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/products/${product.id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        onToast("error", json.message || "Could not delete product.");
        return;
      }
      onProductsChange(products.filter((p) => p.id !== product.id));
      onToast("success", `Deleted "${product.name}".`);
    } catch {
      onToast("error", "Network error deleting product.");
    }
  };

  const activeCount = products.filter((p) => p.isActive).length;
  const featuredCount = products.filter((p) => p.isFeatured).length;

  return (
    <section className="space-y-6">
      {/* Header & Add Button */}
      <div className="bg-white rounded-2xl border border-[#E6E4DF] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#532C8C]">
            <Package className="w-4 h-4" />
            <span>Product Detail Management</span>
          </div>
          <p className="text-xs text-[#525563] mt-1">
            {products.length} total products · {activeCount} active ·{" "}
            {featuredCount} featured. Changes update the live catalogue, category pages, and brand pages.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="px-5 py-3 rounded-xl bg-[#F36F21] hover:bg-[#532C8C] text-white font-extrabold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition shadow-md cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row gap-3 bg-white p-4 rounded-2xl border border-[#E6E4DF]">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by product name, SKU, brand, category, or specs..."
            className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
          />
        </div>

        <select
          value={brandFilter}
          onChange={(e) => setBrandFilter(e.target.value)}
          className="p-2.5 text-xs rounded-xl border border-[#D1D5DB] bg-white font-medium"
        >
          <option value="ALL">All Brands ({BRAND_OPTIONS.length})</option>
          {BRAND_OPTIONS.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="p-2.5 text-xs rounded-xl border border-[#D1D5DB] bg-white font-medium"
        >
          <option value="ALL">All Categories ({CATEGORY_OPTIONS.length})</option>
          {CATEGORY_OPTIONS.map((c) => (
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
          <option value="ACTIVE">Active Only</option>
          <option value="HIDDEN">Hidden Only</option>
          <option value="FEATURED">Featured Only</option>
        </select>

        {(searchQuery ||
          brandFilter !== "ALL" ||
          categoryFilter !== "ALL" ||
          statusFilter !== "ALL") && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setBrandFilter("ALL");
              setCategoryFilter("ALL");
              setStatusFilter("ALL");
            }}
            className="px-3 py-2 text-xs font-bold text-[#525563] hover:text-[#0D0E14] inline-flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E6E4DF] p-12 text-center text-sm text-[#525563]">
          No products match your current filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className={`bg-white rounded-2xl border overflow-hidden flex flex-col justify-between shadow-sm transition ${
                product.isActive
                  ? "border-[#E6E4DF]"
                  : "border-dashed border-amber-300 opacity-80"
              }`}
            >
              <div>
                <div className="h-44 bg-[#FAF9F7] border-b border-[#E6E4DF] p-4 relative flex items-center justify-center">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  ) : (
                    <div className="text-center text-gray-400 space-y-1">
                      <ImageOff className="w-8 h-8 mx-auto" />
                      <span className="text-[11px] block">No image</span>
                    </div>
                  )}

                  <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#0D0E14] text-white">
                      {product.brand}
                    </span>
                    {product.isFeatured && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#FFF6F0] text-[#F36F21] border border-[#F36F21]/30 inline-flex items-center gap-1">
                        <Star className="w-2.5 h-2.5 fill-[#F36F21]" />
                        Featured
                      </span>
                    )}
                  </div>

                  <span
                    className={`absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                      product.isActive
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-amber-50 text-amber-700 border border-amber-200"
                    }`}
                  >
                    {product.isActive ? "Active" : "Hidden"}
                  </span>
                </div>

                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-wider text-[#532C8C] font-bold">
                    <span className="truncate">{product.category}</span>
                    {product.sku && (
                      <span className="text-gray-400 shrink-0">
                        {product.sku}
                      </span>
                    )}
                  </div>

                  <h3 className="font-bold text-sm text-[#0D0E14] line-clamp-2">
                    {product.name}
                  </h3>

                  <p className="text-xs text-[#525563] line-clamp-2 leading-relaxed">
                    {product.shortDescription || "No short description."}
                  </p>

                  <div className="pt-2 border-t border-[#F0F0F0] flex flex-wrap gap-2 text-[11px] text-[#525563]">
                    <span>
                      <strong>{Object.keys(product.specs || {}).length}</strong>{" "}
                      specs
                    </span>
                    <span>·</span>
                    <span>
                      <strong>{(product.applications || []).length}</strong>{" "}
                      apps
                    </span>
                    <span>·</span>
                    <span className="text-[#0077C0] font-semibold">
                      {product.stockStatus}
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-4 py-3 border-t border-[#E6E4DF] flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEditModal(product)}
                  className="flex-1 py-2 px-3 rounded-lg bg-[#532C8C] hover:bg-[#36195E] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit Details</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleToggleActive(product)}
                  className="p-2 rounded-lg border border-[#E6E4DF] text-[#525563] hover:text-[#0D0E14] hover:bg-gray-50 transition cursor-pointer"
                  title={
                    product.isActive
                      ? "Hide from storefront"
                      : "Show on storefront"
                  }
                >
                  {product.isActive ? (
                    <Eye className="w-3.5 h-3.5" />
                  ) : (
                    <EyeOff className="w-3.5 h-3.5" />
                  )}
                </button>

                <Link
                  href={`/products/${product.slug}`}
                  target="_blank"
                  className="p-2 rounded-lg border border-[#E6E4DF] text-[#525563] hover:text-[#0077C0] hover:bg-gray-50 transition"
                  title="View Product Page"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>

                <button
                  type="button"
                  onClick={() => handleDelete(product)}
                  className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 transition cursor-pointer"
                  title="Delete Product"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Product Modal */}
      {modalOpen && (
        <div
          onClick={closeModal}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl border border-[#E6E4DF] max-w-4xl w-full shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
          >
            <div className="px-6 py-4 border-b border-[#E6E4DF] flex items-center justify-between bg-[#FAF9F7]">
              <div>
                <h3 className="font-display text-lg font-extrabold text-[#0D0E14]">
                  {editingProduct
                    ? `Edit Product: ${editingProduct.name}`
                    : "Add New Product"}
                </h3>
                <p className="text-[11px] text-[#525563]">
                  Manage product image, brand, category, specifications, applications, and visibility.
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
              className="p-6 space-y-6 overflow-y-auto text-xs"
            >
              {/* Image + Basic Details */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Product Image Box */}
                <div className="lg:col-span-5 space-y-3">
                  <label className="block font-bold text-[#272935]">
                    Product Image
                  </label>
                  <div className="h-48 rounded-xl border-2 border-dashed border-[#D1D5DB] bg-[#FAF9F7] flex flex-col items-center justify-center p-3 overflow-hidden relative">
                    {form.removeImage ? (
                      <div className="text-center text-red-500 space-y-1">
                        <ImageOff className="w-8 h-8 mx-auto" />
                        <span className="text-[11px] font-semibold block">
                          Image will be removed on save
                        </span>
                      </div>
                    ) : pickedFilePreview || form.imageUrl ? (
                      <img
                        src={pickedFilePreview || form.imageUrl}
                        alt={form.name || "Product preview"}
                        className="max-h-full max-w-full object-contain"
                      />
                    ) : (
                      <div className="text-center text-gray-400 space-y-1">
                        <Upload className="w-7 h-7 mx-auto" />
                        <span className="text-[11px] block">
                          Upload PNG, JPG, WebP (Max 5 MB)
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-3.5 py-2 rounded-lg bg-[#0077C0] hover:bg-[#005B94] text-white font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>
                        {editingProduct ? "Replace Image File" : "Upload Image"}
                      </span>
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
                        <span>Remove Image</span>
                      </button>
                    )}
                  </div>

                  <div>
                    <label className="block font-bold text-[#525563] mb-1">
                      Or Image URL / Path
                    </label>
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
                      placeholder="https://ik.imagekit.io/... or /assets/product/..."
                      className="w-full p-2.5 rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                    />
                  </div>
                </div>

                {/* Core Fields */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="sm:col-span-2">
                      <label className="block font-bold text-[#272935] mb-1">
                        Product Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="e.g. 3M Cubitron II Abrasive Disc"
                        className="w-full p-2.5 rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-[#272935] mb-1">
                        Brand *
                      </label>
                      <select
                        value={form.brand}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            brand: e.target.value,
                          }))
                        }
                        className="w-full p-2.5 rounded-xl border border-[#D1D5DB] bg-white focus:outline-none focus:border-[#532C8C]"
                      >
                        {Array.from(
                          new Set([...BRAND_OPTIONS, form.brand].filter(Boolean))
                        ).map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-[#272935] mb-1">
                        Category *
                      </label>
                      <select
                        value={form.category}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            category: e.target.value,
                          }))
                        }
                        className="w-full p-2.5 rounded-xl border border-[#D1D5DB] bg-white focus:outline-none focus:border-[#532C8C]"
                      >
                        {Array.from(
                          new Set(
                            [...CATEGORY_OPTIONS, form.category].filter(Boolean)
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
                        URL Slug (auto if blank)
                      </label>
                      <input
                        type="text"
                        value={form.slug}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, slug: e.target.value }))
                        }
                        placeholder="e.g. 3m-cubitron-ii-disc"
                        className="w-full p-2.5 rounded-xl border border-[#D1D5DB] font-mono focus:outline-none focus:border-[#532C8C]"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-[#272935] mb-1">
                        SKU / Code (optional)
                      </label>
                      <input
                        type="text"
                        value={form.sku}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, sku: e.target.value }))
                        }
                        placeholder="e.g. P-27 or 3M-737U"
                        className="w-full p-2.5 rounded-xl border border-[#D1D5DB] font-mono focus:outline-none focus:border-[#532C8C]"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-[#272935] mb-1">
                        Sub-Category / Division
                      </label>
                      <input
                        type="text"
                        value={form.subCategory}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            subCategory: e.target.value,
                          }))
                        }
                        placeholder="e.g. Epoxy Coatings"
                        className="w-full p-2.5 rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-[#272935] mb-1">
                        Subtitle / Tag
                      </label>
                      <input
                        type="text"
                        value={form.subtitle}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            subtitle: e.target.value,
                          }))
                        }
                        placeholder="e.g. 2K Automotive Paint"
                        className="w-full p-2.5 rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                      />
                    </div>
                  </div>

                  {/* Stock & Visibility */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                    <div>
                      <label className="block font-bold text-[#272935] mb-1">
                        Availability
                      </label>
                      <select
                        value={form.stockStatus}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            stockStatus: e.target.value,
                          }))
                        }
                        className="w-full p-2.5 rounded-xl border border-[#D1D5DB] bg-white"
                      >
                        {STOCK_STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-[#272935] mb-1">
                        Pack Unit
                      </label>
                      <select
                        value={form.stockUnit}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            stockUnit: e.target.value,
                          }))
                        }
                        className="w-full p-2.5 rounded-xl border border-[#D1D5DB] bg-white"
                      >
                        {STOCK_UNIT_OPTIONS.map((u) => (
                          <option key={u} value={u}>
                            {u}
                          </option>
                        ))}
                      </select>
                    </div>

                    <label className="flex items-center gap-2 p-2.5 rounded-xl border border-[#E6E4DF] bg-[#FAF9F7] cursor-pointer self-end">
                      <input
                        type="checkbox"
                        checked={form.isFeatured}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            isFeatured: e.target.checked,
                          }))
                        }
                        className="rounded"
                      />
                      <span className="font-bold text-[#272935]">Featured</span>
                    </label>

                    <label className="flex items-center gap-2 p-2.5 rounded-xl border border-[#E6E4DF] bg-[#FAF9F7] cursor-pointer self-end">
                      <input
                        type="checkbox"
                        checked={form.isActive}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            isActive: e.target.checked,
                          }))
                        }
                        className="rounded"
                      />
                      <span className="font-bold text-[#272935]">Active</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Descriptions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#272935] mb-1">
                    Short Description (Card Summary)
                  </label>
                  <textarea
                    rows={3}
                    value={form.shortDescription}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        shortDescription: e.target.value,
                      }))
                    }
                    placeholder="Concise summary shown on product cards..."
                    className="w-full p-2.5 rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#272935] mb-1">
                    Full Product Description
                  </label>
                  <textarea
                    rows={3}
                    value={form.description}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                    placeholder="Detailed product information for the detail page..."
                    className="w-full p-2.5 rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                  />
                </div>
              </div>

              {/* Applications & Priority Badge */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <label className="block font-bold text-[#272935] mb-1">
                    Recommended Applications (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={form.applicationsText}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        applicationsText: e.target.value,
                      }))
                    }
                    placeholder="e.g. Surface Preparation, Dry Sanding, Paint Refinishing"
                    className="w-full p-2.5 rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#272935] mb-1">
                    Highlight Badge (optional)
                  </label>
                  <input
                    type="text"
                    value={form.priorityBadge}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        priorityBadge: e.target.value,
                      }))
                    }
                    placeholder="e.g. High Priority"
                    className="w-full p-2.5 rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                  />
                </div>
              </div>

              {/* Technical Specifications Key-Value Editor */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-[#272935]">
                    Technical Specifications
                  </label>
                  <button
                    type="button"
                    onClick={addSpecRow}
                    className="px-3 py-1 rounded-lg bg-[#F5F0FC] text-[#532C8C] hover:bg-[#532C8C] hover:text-white font-bold inline-flex items-center gap-1 transition cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Spec Row</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {form.specs.map((row, idx) => (
                    <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                      <input
                        type="text"
                        value={row.key}
                        onChange={(e) =>
                          handleSpecChange(idx, "key", e.target.value)
                        }
                        placeholder="Spec Name (e.g. Mix Ratio, Grit Range)"
                        className="col-span-5 p-2.5 rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                      />
                      <input
                        type="text"
                        value={row.value}
                        onChange={(e) =>
                          handleSpecChange(idx, "value", e.target.value)
                        }
                        placeholder="Spec Value (e.g. 2:1 + 10% Thinner)"
                        className="col-span-6 p-2.5 rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                      />
                      <button
                        type="button"
                        onClick={() => removeSpecRow(idx)}
                        className="col-span-1 p-2 rounded-lg text-red-500 hover:bg-red-50 flex items-center justify-center cursor-pointer"
                        title="Remove row"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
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
                      : editingProduct
                      ? "Update Product"
                      : "Create Product"}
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
