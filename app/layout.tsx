import type { Metadata } from "next";
import { Sora } from "next/font/google";
import { content } from "@/content";
import "./globals.css";

const sora = Sora({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://usecoding.vercel.app"),
  title: content.seo.title,
  description: content.seo.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${sora.className} antialiased`}>
      <body className="bg-ink text-paper">{children}</body>
    </html>
  );
}
