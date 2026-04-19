import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { AuthProvider } from "@/components/auth-provider";
import Navbar from "@/components/navbar";
import LoginModal from "@/components/login-modal";
import PwaRegister from "@/components/pwa-register";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "SaaS Bazzar — Discover & Acquire Premium SaaS Products",
  description:
    "Browse curated SaaS businesses — from mobile apps to AI bots. Secure escrow, verified metrics, and instant transfer on the #1 SaaS marketplace.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col" style={{ margin: 0 }}>
        <ThemeProvider>
          <AuthProvider>
            <PwaRegister />
            <Navbar />
            <LoginModal />
            <main style={{ flex: 1 }}>{children}</main>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
