import type { Metadata } from "next";
import { Sora } from "next/font/google";
import { content } from "@/content";
import "./globals.css";

const sora = Sora({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://usecoding.vercel.app"),
  title: `${content.brand} | Sites e sistemas para negócios locais`,
  description: "Sites, agendamento online e sistemas de gestão. Fale com a CODING pelo WhatsApp.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${sora.className} antialiased`}>
      <body className="bg-white text-slate-900">{children}</body>
    </html>
  );
}
