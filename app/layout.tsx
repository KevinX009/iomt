import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "./components/Sidebar";
import { DataProvider } from "./context/DataContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IoMT Monitoring Dashboard",
  description: "Medical anomaly detection system",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="h-full text-gray-900 bg-gray-100">
        <div className="flex min-h-screen bg-gray-100">

          {/* Sidebar (GLOBAL) */}
          <Sidebar />

          {/* Page content */}
          <DataProvider>
            <main className="flex-1 p-6">
              {children}
            </main>
          </DataProvider>

        </div>
      </body>
    </html>
  );
}