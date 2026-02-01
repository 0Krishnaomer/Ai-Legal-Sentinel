import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Credentials({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" }
            },
            authorize: async (credentials) => {
                try {
                    console.log("Authorize called with:", credentials);
                    // Simple validation without Zod
                    if (!credentials?.email || !credentials?.password) {
                        return null;
                    }

                    const email = credentials.email as string;
                    const password = credentials.password as string;

                    if (password.length < 6) return null;

                    console.log("Credentials parsed successfully:", email);

                    // Mock authentication
                    return {
                        id: "1",
                        name: "Demo User",
                        email: email,
                    };
                } catch (error) {
                    console.error("Auth error:", error);
                    return null;
                }
            }
        })
    ],
    pages: {
        signIn: '/login'
    },
    trustHost: true,
    session: { strategy: "jwt" }
});
