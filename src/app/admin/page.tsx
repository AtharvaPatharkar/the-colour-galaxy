import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/admin-auth";
import { listEnquiries, listGalleryItems } from "@/lib/admin-store";
import { listManagedProducts } from "@/lib/product-store";
import { listManagedBlogs } from "@/lib/blog-store";
import { isImageKitConfigured } from "@/lib/imagekit";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Panel | The Colour Galaxy",
};

export default async function AdminPage({
  searchParams,
}: {
  searchParams?: Promise<{ tab?: string }>;
}) {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const resolvedParams = searchParams ? await searchParams : {};
  const tabParam = resolvedParams.tab;
  const defaultTab =
    tabParam === "enquiries" ||
    tabParam === "gallery" ||
    tabParam === "products" ||
    tabParam === "blogs"
      ? tabParam
      : "products";

  const [enquiries, gallery, products, blogs] = await Promise.all([
    listEnquiries(),
    listGalleryItems(),
    listManagedProducts({ includeInactive: true }),
    listManagedBlogs({ includeDrafts: true }),
  ]);

  return (
    <AdminDashboard
      adminEmail={session.email}
      initialEnquiries={enquiries}
      initialGallery={gallery}
      initialProducts={products}
      initialBlogs={blogs}
      imageKitConfigured={isImageKitConfigured()}
      defaultTab={defaultTab}
    />
  );
}
