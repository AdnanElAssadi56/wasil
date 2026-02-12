import type { Metadata } from "next";
import "./globals.css";
import { ToastProvider } from "@/components/ui/toast";

import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Wasil (واصل) — Libya's Delivery Network",
  description:
    "Prepaid credit-based food & grocery delivery platform built for Libya's cash-based economy. No banks. No settlements. Just deliver.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
        />
      </head>
      <body className="antialiased font-sans bg-white text-gray-900">
        <ToastProvider>
          <Navbar />
          {children}

        </ToastProvider>
      </body>
    </html>
  );
}
