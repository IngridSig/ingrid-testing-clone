"use client";

import React from "react";
import { CartProvider } from "./context/BasketContext";
import Header from "./components/Header";
import Footer from "./components/Footer";

import "./globals.css";
import CookieBanner from "./components/CookieBanner";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <CartProvider>
        <body>
          <Header />
          {children}
          <CookieBanner />
          <Footer />
        </body>
      </CartProvider>
    </html>
  );
}
