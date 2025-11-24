import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata = {
  title: "Next.js Demo App",
  description: "Created by Antigravity",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="site-main">
          <div className="container">
            <header className="hero">
              <h1>Welcome to the shop</h1>
              <p className="lead">A refreshed look — brighter, modern, and playful.</p>
            </header>
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
