import type { Metadata } from "next";
import { ClerkProvider, Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LinkShort – Shorten, Share & Track Your Links",
  description:
    "LinkShort is a fast, secure URL shortener with click analytics. Shorten long links in seconds and track every click.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col">
        <ClerkProvider>
          <header className="flex justify-between items-center px-6 py-4 h-16 border-b border-border">
            <Link href="/" className="text-lg font-semibold tracking-tight">
              LinkShort
            </Link>
            <div className="flex items-center gap-4">
              <Show when="signed-out">
                <SignInButton mode="modal" />
                <SignUpButton mode="modal">
                  <Button className="rounded-full bg-[#6c47ff] text-white hover:bg-[#5a3dd4]">
                    Sign Up
                  </Button>
                </SignUpButton>
              </Show>
              <Show when="signed-in">
                <UserButton />
              </Show>
            </div>
          </header>
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
