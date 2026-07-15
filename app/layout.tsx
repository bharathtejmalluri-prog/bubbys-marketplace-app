import "./globals.css";
import Script from "next/script";
import { CartProvider } from "../context/CartContext";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bubby's Marketplace",
  description: "Premium Fashion Marketplace",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          {children}
        </CartProvider>

        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="beforeInteractive"
        />
      </body>
    </html>
  );
}