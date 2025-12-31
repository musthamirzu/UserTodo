import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "Users App",
  description: "Next.js + Node.js + MongoDB",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        <Navbar />
        <main className="max-w-6xl mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}
