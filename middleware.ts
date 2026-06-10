import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/admin/login",
  },
});

// Protege apenas /admin (a página de login fica em /admin/login e não casa com o matcher)
export const config = {
  matcher: ["/admin"],
};
