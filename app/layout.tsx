import type { Metadata } from "next";
import { Urbanist } from "next/font/google";
import "./globals.css";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import { Suspense } from "react";
import ModalProviders from "@/providers/modal-providers";
import ToastProvider from "@/providers/toast-provider";


const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Store",
  description: "Store",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${urbanist.variable} ${urbanist.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
         <Suspense fallback={<div className="h-16 border-b" />}>
         <ModalProviders/>
         <ToastProvider/>
          <Navbar />
        </Suspense>
        {children}
        <Footer/>
        </body>
    </html>
  );
}