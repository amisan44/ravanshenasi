// app/user/profile/page.js
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/prisma";
import ProfileForm from "./ProfileForm";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return <p className="p-6 text-red-500">لطفاً ابتدا وارد شوید.</p>;
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      name: true,
      email: true,
      mobile: true,
      profile: true, // ← بعد از اصلاح schema.prisma این کار می‌کنه
    },
  });

  return <ProfileForm initialProfile={user} />;
}
