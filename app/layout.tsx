// app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import { GeistSans, GeistMono } from "geist/font"; // Correct import

export const metadata: Metadata = {
  title: "PiRadio",
  description: "Website Radio Sekolah - PiRadio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body
        className={`${GeistSans.className} ${GeistMono.variable} antialiased bg-gray-100`}
      >
        {/* Fixed Navbar */}
        <header className="fixed top-0 left-0 w-full bg-blue-600 text-white py-4 shadow-md z-50">
          <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold">PiRadio</h1>
          </div>
        </header>

        {/* Main content with top padding */}
        <main className="pt-20">{children}</main>
      </body>
    </html>
  );
}