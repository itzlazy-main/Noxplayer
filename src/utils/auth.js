import { getToken } from "next-auth/jwt";
import Jwt from "jsonwebtoken";
import User from "@/models/User";
import dbConnect from "@/utils/dbconnect";

const AUTH_SECRET = process.env.JWT_SECRET || process.env.NEXTAUTH_SECRET;

// Resolve both NextAuth sessions and the legacy httpOnly "token" cookie.
export default async function auth(req) {
  if (!AUTH_SECRET) {
    console.error("Authentication secret is not configured");
    return null;
  }

  let token = null;
  try {
    token = await getToken({ req, secret: AUTH_SECRET });
  } catch (error) {
    console.warn("NextAuth token lookup failed; checking legacy session cookie");
  }

  if (!token?.email) {
    const cookieToken =
      req.cookies?.get?.("token")?.value ||
      req.headers?.get?.("cookie")
        ?.split(";")
        .map((part) => part.trim())
        .find((part) => part.startsWith("token="))
        ?.slice("token=".length);

    if (cookieToken) {
      try {
        token = Jwt.verify(decodeURIComponent(cookieToken), AUTH_SECRET);
      } catch {
        return null;
      }
    }
  }

  if (!token?.email) return null;

  try {
    await dbConnect();
    return await User.findOne({ email: String(token.email).toLowerCase() });
  } catch (error) {
    console.error("Authentication user lookup failed:", error);
    return null;
  }
}
