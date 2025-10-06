import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/admin/login",
  },
  callbacks: {
    authorized: ({ req, token }) => {
      const { pathname } = req.nextUrl;
      if (pathname.startsWith("/admin/login")) return true;
      return !!token;
    },
  },
});

export const config = {
  matcher: ["/admin/:path*"],
};
