import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/admin-auth";
import { listEnquiries, listGalleryItems } from "@/lib/admin-store";
import { listManagedProducts } from "@/lib/product-store";
import { listManagedBlogs } from "@/lib/blog-store";
import { isImageKitConfigured } from "@/lib/imagekit";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Blog Management | Admin Panel | The Colour Galaxy",
};

export default async function AdminBlogsPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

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
      defaultTab="blogs"
    />
  );
}
