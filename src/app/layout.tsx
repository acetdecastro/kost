import "@/styles/globals.css";

import { type Metadata } from "next";
// import { Geist } from "next/font/google";
import { Inter, Fira_Code } from "next/font/google";

import { TRPCReactProvider } from "@/trpc/react";
import { DesktopNav, MobileNav, ThemeProvider } from "@/components";
import { Toaster } from "sonner";

// const firaSans = Fira_Sans({
//   subsets: ["latin"],
//   variable: "--font-fira-sans",
//   weight: ["200", "400", "500", "600", "700", "800", "900"],
// });

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  // weight: ["200", "400", "500", "600", "700", "800", "900"],
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-number",
});

export const metadata: Metadata = {
  title: "Kost App",
  description: "Product Costing Calculator",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${firaCode.variable}`}
      suppressHydrationWarning
    >
      <body className="relative min-h-screen antialiased">
        <TRPCReactProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <main className="px-4 pt-4 pb-2">{children}</main>{" "}
            {/* padding bottom so content isn’t hidden behind mobile nav */}
            <MobileNav />
            <Toaster position="top-center" richColors />
          </ThemeProvider>
        </TRPCReactProvider>
      </body>
    </html>
  );
}
