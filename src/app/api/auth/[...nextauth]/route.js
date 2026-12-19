import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import dbConnect from "@/utils/dbconnect";
import GoogleProvider from "next-auth/providers/google";
import UserData from "@/models/UserData";

const options = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          if (!credentials?.email || !credentials?.password) return null;
          await dbConnect();
          const email = String(credentials.email).trim().toLowerCase();
          const user = await User.findOne({ email });
          if (!user?.password) return null;
          return (await bcrypt.compare(credentials.password, user.password))
            ? user
            : null;
        } catch (error) {
          console.error("Credentials authorization failed:", error);
          return null;
        }
      },
    }),
  ],
  pages: {
    signIn: "/login",
    signOut: "/",
    error: "/",
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
  },
  secret: process.env.JWT_SECRET || process.env.NEXTAUTH_SECRET,
  callbacks: {
    async signIn({ account, profile }) {
      if (account?.provider !== "google") return true;

      try {
        await dbConnect();
        const email = String(profile?.email || "").trim().toLowerCase();
        if (!email) return false;

        const existingUser = await User.findOne({ email });
        if (existingUser) return true;

        const userData = await UserData.create({});
        await User.create({
          userName: profile?.name || email.split("@")[0],
          email,
          imageUrl: profile?.picture || `https://api.dicebear.com/9.x/thumbs/svg?seed=${encodeURIComponent(email)}`,
          userData: userData._id,
          isVerified: Boolean(profile?.email_verified),
        });
        return true;
      } catch (error) {
        console.error("Google sign-in user sync failed:", error);
        return false;
      }
    },
  },
};

const handler = NextAuth(options);
export { handler as GET, handler as POST };
