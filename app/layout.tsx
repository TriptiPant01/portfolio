import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import SkipLink from "@/components/layout/SkipLink";
import ChatWidget from "@/components/chat/ChatWidget";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tripti Pant | Senior React Native & Full-Stack Developer",
  description:
    "Portfolio of Tripti Pant, a senior React Native and full-stack developer based in Kathmandu, Nepal.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <SkipLink />
        <Navbar />
        {children}
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
