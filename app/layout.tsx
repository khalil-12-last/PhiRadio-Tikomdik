import "./globals.css";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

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
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-100`}
      >
        {/* Navbar tetap di atas layar */}
        <header className="fixed top-0 left-0 w-full bg-blue-600 text-white py-4 shadow-md z-50">
          <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold">PiRadio</h1>
          </div>
        </header>

        {/* Konten utama, beri jarak di bawah navbar */}
        <main className="pt-20">{children}</main>
      </body>
    </html>
  );
}
