import type { Metadata } from "next";
import { Manrope, Newsreader } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Partner Careers",
  description: "Create and manage job postings",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${newsreader.variable} h-full antialiased`}
    >
      
      <body className="min-h-full flex flex-col">
        {children}
        
        
        <script>window.aichatbotApiKey=&quot;9929ca97-7800-43ef-9d69-a5061617dbf1&quot;; window.aichatbotProviderId=&quot;f9e9c5e4-6d1a-4b8c-8d3f-3f9e9c5e46d1&quot;;</script><script src="https://script.chatlab.com/aichatbot.js" id="9929ca97-7800-43ef-9d69-a5061617dbf1" defer></script>
        </body>
    </html>
  );
}
