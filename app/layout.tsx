import type { Metadata } from "next";
import { Sora } from "next/font/google";
import { content } from "@/content";
import "./globals.css";

const sora = Sora({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${content.brand} | ${content.role}`,
  description: content.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${sora.className} antialiased`}>
      <body className="bg-white text-slate-900">{children}</body>
    </html>
  );
}
