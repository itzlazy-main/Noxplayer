import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import dbConnect from "@/utils/dbconnect";

const secret = process.env.JWT_SECRET || process.env.NEXTAUTH_SECRET;

const options = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          const email = String(credentials?.email || "").trim().toLowerCase();
          const password = String(credentials?.password || "");
          if (!email || !password) return null;
          await dbConnect();
          const user = await User.findOne({ email }).lean();
          if (!user?.password || !(await bcrypt.compare(password, user.password))) return null;
          return {
            id: String(user._id),
            email: user.email,
            name: user.userName,
            userName: user.userName,
            image: user.imageUrl,
            imageUrl: user.imageUrl,
          };
        } catch (error) {
          console.error("Credentials authorization failed:", error);
          return null;
        }
      },
    }),
  ],
  pages: { signIn: "/login", signOut: "/", error: "/login" },
  session: { strategy: "jwt", maxAge: 30 * 24 * 60 * 60 },
  secret,
  callbacks: {
    async jwt({ token, user, trigger }) {
      if (user) {
        token.id = user.id;
        token.userName = user.userName || user.name;
        token.imageUrl = user.imageUrl || user.image;
      }
      // Refresh editable profile fields from MongoDB after useSession().update().
      if (trigger === "update" && token.id) {
        try {
          await dbConnect();
          const current = await User.findById(token.id).select("userName imageUrl email").lean();
          if (current) {
            token.userName = current.userName;
            token.imageUrl = current.imageUrl;
            token.email = current.email;
          }
        } catch (error) {
          console.error("Session profile refresh failed:", error);
        }
      }
      return token;
    },
    async session({ session, token }) {
      session.user = session.user || {};
      session.user.id = token.id || token.sub || null;
      session.user.name = token.userName || session.user.name || "";
      session.user.email = token.email || session.user.email || "";
      session.user.image = token.imageUrl || session.user.image || null;
      session.userName = session.user.name;
      session.imageUrl = session.user.image;
      return session;
    },
  },
};

const handler = NextAuth(options);
export { handler as GET, handler as POST };
