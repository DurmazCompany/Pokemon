import type { Metadata } from "next";
import "../styles/globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ToastProvider } from "@/components/ui/Toast";
import { CartProvider } from "@/context/CartContext";
import { AdminProvider } from "@/context/AdminContext";

export const metadata: Metadata = {
  title: "TCG E-Ticaret Demo",
  description: "Trading Card Game (TCG) e-ticaret sitesi demo uygulaması",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>
        <ToastProvider>
          <CartProvider>
            <AdminProvider>
              <Header />
              <main>{children}</main>
              <Footer />
            </AdminProvider>
          </CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
