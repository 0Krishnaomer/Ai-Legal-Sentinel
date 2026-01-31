import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Credentials({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" }
            },
            authorize: async (credentials) => {
                const parsedCredentials = z.object({
                    email: z.string().email(),
                    password: z.string().min(6)
                }).safeParse(credentials);

                if (parsedCredentials.success) {
                    const { email, password } = parsedCredentials.data;

                    // Mock authentication - accepts any valid email/password combo
                    // In production, this would query the database
                    return {
                        id: "1",
                        name: "Demo User",
                        email: email,
                    };
                }
                return null;
            }
        })
    ],
    pages: {
        signIn: '/login'
    },
    trustHost: true,
    session: { strategy: "jwt" }
});
