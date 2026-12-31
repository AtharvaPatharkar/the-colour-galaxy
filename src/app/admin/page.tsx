import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/admin-auth";
import { listEnquiries, listGalleryItems } from "@/lib/admin-store";
import { isImageKitConfigured } from "@/lib/imagekit";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Panel | The Colour Galaxy",
};

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const [enquiries, gallery] = await Promise.all([
    listEnquiries(),
    listGalleryItems(),
  ]);

  return (
    <AdminDashboard
      adminEmail={session.email}
      initialEnquiries={enquiries}
      initialGallery={gallery}
      imageKitConfigured={isImageKitConfigured()}
    />
  );
}
