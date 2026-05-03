import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Sidebar from "@/components/Sidebar";
import "../src/index.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Omni Message - Amaizing IT",
  description: "Enterprise Unified Inbox and Social Media Matrix",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#0f172a] text-slate-200 antialiased overflow-x-hidden`}>
        <div className="flex">
          <Sidebar />
          <main className="flex-1 ml-[80px] lg:ml-[260px] min-h-screen">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
