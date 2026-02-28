import "@/styles/globals.css";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bastar Maart",
  description: "Hyperlocal quick-commerce for daily essentials"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <Link href="/" className="brand">Bastar Maart</Link>
          <nav>
            <Link href="/products">Products</Link>
            <Link href="/cart">Cart</Link>
            <Link href="/admin">Admin</Link>
          </nav>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
