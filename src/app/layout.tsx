import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://helicorp.com"),
  title: {
    template: "%s | SMARTFUTURE",
    default: "SMARTFUTURE - Smart Technology for Modern Living",
  },
  description:
    "Your ultimate destination for the latest smart devices and accessories.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "SMARTFUTURE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`} suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange>
          <Navbar />
          <main className="min-h-[calc(100vh-64px)] w-full bg-background overflow-hidden">
            {children}
          </main>
          <Footer />
          <Toaster position="bottom-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
