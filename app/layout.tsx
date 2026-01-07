// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import Header from "./components/header";
import { CartProvider } from "./context/CartContext";
import { Poppins } from 'next/font/google';
import Footer from "./components/Footer";
import { Suspense } from "react";
import ClientLayout from "./components/ClientLayout";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['100','200','300','400','500','600','700','800','900'],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: "WeloveUsed",
  description: "We sell used and vintage items online - clothing, antiques, collectibles and more.",
  
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>

        {/* Google OAuth */}
        <Script
          src="https://accounts.google.com/gsi/client"
          strategy="afterInteractive"
        />

        <CartProvider>
          <Header />

          <Suspense>
            <ClientLayout>
              <main>{children}</main>
              <Footer />
            </ClientLayout>
          </Suspense>

        </CartProvider>

      </body>
    </html>
  );
}
