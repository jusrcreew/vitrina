import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Витрина",
  description: "Витрина интернет-магазина"
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <header className="header">
          <div className="container header-inner">
            <Link href="/" className="logo">Витрина</Link>
            <Link href="/" className="nav-link">Каталог</Link>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer className="footer">
          <div className="container">© 2026 Витрина</div>
        </footer>
      </body>
    </html>
  );
}
