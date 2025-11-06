import type { Metadata } from "next";
import "../styles/globals.css";
import Link from "next/link";
import { CartProvider } from "../components/CartContext";

export const metadata: Metadata = {
  title: "Agentic Clothing",
  description: "Modern clothing e-commerce built with Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <header className="site-header">
            <div className="container header-inner">
              <Link href="/" className="brand">Agentic Clothing</Link>
              <nav className="nav">
                <Link href="/" className="nav-link">Home</Link>
                <Link href="/cart" className="nav-link">Cart</Link>
              </nav>
            </div>
          </header>
          <main className="container">{children}</main>
          <footer className="site-footer">
            <div className="container">? {new Date().getFullYear()} Agentic Clothing</div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
