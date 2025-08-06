import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import prisma from "@/lib/prisma";
import { compare } from "bcryptjs";

export const authOptions = {
  session: {
    strategy: "jwt",
  },
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        identifier: { label: "Email or Mobile", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const user = await prisma.user.findFirst({
          where: {
            OR: [
              { email: credentials.identifier },
              { mobile: credentials.identifier },
            ],
          },
        });

        if (!user) {
          throw new Error("کاربر یافت نشد");
        }

        const isValid = await compare(credentials.password, user.password);
        if (!isValid) {
          throw new Error("رمز عبور اشتباه است");
        }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.userId = user.id;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      // اطلاعات اصلی از توکن
      session.user.id = token.userId;
      session.user.role = token.role;

      // دریافت اطلاعات پروفایل کاربر
      const profile = await prisma.profile.findUnique({
        where: { userId: token.userId },
        select: { photoUrl: true },
      });

      session.user.photoUrl = profile?.photoUrl || "/images/default-avatar.jpg";

      return session;
    },
  },
  pages: {
    signIn: "/auth/login",
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
